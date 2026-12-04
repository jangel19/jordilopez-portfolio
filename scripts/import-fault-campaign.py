"""Derive the portfolio's figure data from the completed k=100 campaign."""
import csv
import json
from collections import Counter
from decimal import Decimal
from pathlib import Path
import sys

repo = Path(sys.argv[1])
campaign = repo / "artifacts/propagation/summary_k100"
report = repo / "results/propagation_k100"
depths = ("stem_early", "middle", "late", "last_block", "head_only")
labels = ("masked", "attenuated", "neutral", "amplified", "single_point", "head_only")


def read(path):
    with path.open(newline="") as source:
        return list(csv.DictReader(source))


def event_count(row, column):
    count = Decimal(row[column]) * int(row["n_images"])
    assert count == count.to_integral_value(), (column, count)
    return int(count)


predictions = read(report / "clean_predictions.csv")
assert all(int(row["correct"]) == (row["label"] == row["clean_prediction"]) for row in predictions)
correct = sum(int(row["correct"]) for row in predictions)
faults = read(campaign / "fault_summaries.csv")
assert len(faults) == json.loads((campaign / "manifest.json").read_text())["n_faults"]
assert not any(event_count(row, "outcome_error") for row in faults)
assert all(int(row["n_images"]) == len(predictions) for row in faults)
sign_bit = max(int(row["bit"]) for row in faults)
tensor_depth = {row["op"]: row["depth"] for row in faults}
weights = {
    row["op_index"]: int(row["param_count"])
    for row in read(repo / "layer_inventory.csv")
    if row["op_index"] in tensor_depth
}
assert weights.keys() == tensor_depth.keys()

cell_draws = Counter()
cell_harm = Counter()
for row in faults:
    key = (row["op"], row["bit"])
    cell_draws[key] += 1
    cell_harm[key] += event_count(row, "transition_correct_to_wrong")
stored_bits = sum(weights[op] for op, _ in cell_draws)
random_flip_rate_all = sum(
    Decimal(weights[op] * cell_harm[(op, bit)]) / (draws * len(predictions))
    for (op, bit), draws in cell_draws.items()
) / stored_bits

buckets = []
for depth in depths:
    group = [row for row in faults if row["depth"] == depth]
    sign_trials = [row for row in group if int(row["bit"]) == sign_bit]
    propagation = {label: sum(event_count(row, f"label_{label}") for row in group) for label in labels}
    assert sum(propagation.values()) == len(group) * len(predictions)
    buckets.append({
        "depth": depth,
        "trials": len(group),
        "signTrials": len(sign_trials),
        "signHarm": sum(event_count(row, "transition_correct_to_wrong") for row in sign_trials),
        "propagation": propagation,
    })

summary = {
    "trials": len(faults),
    "images": len(predictions),
    "cleanCorrect": correct,
    "tensors": len(tensor_depth),
    "bits": len({row["bit"] for row in faults}),
    "randomFlipRateAll": float(random_flip_rate_all),
    "earlyWeights": sum(n for op, n in weights.items() if tensor_depth[op] == "stem_early"),
    "totalWeightBytes": sum(weights.values()),  # One byte per INT8 weight.
    "buckets": buckets,
}
output = Path(__file__).resolve().parents[1] / "src/data/faultCampaign.json"
output.write_text(json.dumps(summary, indent=2) + "\n")
