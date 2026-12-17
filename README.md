# 3-Phase Energy Monitor Dashboard - v1 (UI prototype)

> **Archived.** This is an earlier version. The current dashboard is **[energy-monitor-dashboardv4](https://github.com/erpawan-tech/energy-monitor-dashboardv4)** (live demo, MQTT details, payload format and documentation).

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
## What this version is

The first layout of the dashboard for a 3-phase energy monitor (ESP32 + A7670C LTE): per-phase voltage and current cards, power and device status. It runs on **built-in sample data**; the MQTT connection was not added yet (the connector is isolated in `app.js` for that step).

| File | Content |
|---|---|
| `index.html` | page layout |
| `style.css` | styling |
| `app.js` | display logic with a sample-data timer |

Open `index.html` in a browser to see it.

## Version history

| Version | Change |
|---|---|
| **v1** | UI prototype with sample data |
| [v2](https://github.com/erpawan-tech/energy-monitor-dashboardv2) | live data over MQTT (WebSocket), online/offline status |
| [v3](https://github.com/erpawan-tech/energy-monitor-dashboardv3) | same code as v2 (copy) |
| [v4](https://github.com/erpawan-tech/energy-monitor-dashboardv4) | **current**: offline timeout 30 s, full documentation |

## License

[MIT](LICENSE) (c) 2026 Pawan Singh.
