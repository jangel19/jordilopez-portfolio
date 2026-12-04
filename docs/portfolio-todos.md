# Portfolio review notes

- **Sleepmaxxing evaluation.** The public source and local checkout both have header-only prediction and error logs. To report performance, run a chronological walk-forward evaluation on consented data, train on past windows only, use the same seven-day target for training and evaluation, and report sample count, MAE, and performance against a zero-change baseline. The current training target uses medians while the evaluation helper uses means of shorter windows.
- **CACT validation.** The paper documents the iPhone Sensor Logger comparison and the separate short drift plot. The local February CSV is a separate capture without the paired phone trace. The page describes only what the published plots visibly support.
- **PhysioRecovery validation.** The bell-curve branch is historical. The later local source uses live morning RMSSD and simulator fixtures. The overnight HRV Status input, on-watch signal quality, and physiological accuracy remain unverified.
- **VITA documentation.** The portfolio describes the team's working step and heart-rate prototype. The separate GitHub README still disputes the hardware detail. [VITA repository](https://github.com/jangel19/VITA)
- **Owell.** Public copy is limited to the product architecture, ownership, offline scheduling and verification status. End-to-end hardware validation is pending.
