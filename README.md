# TouchTheo
[![build](https://img.shields.io/github/actions/workflow/status/theojamesvibes/touchtheo/release.yml?style=flat-square)](https://github.com/theojamesvibes/touchtheo/actions)
[![date](https://img.shields.io/github/release-date/theojamesvibes/touchtheo?style=flat-square)](https://github.com/theojamesvibes/touchtheo/releases)
[![platform](https://img.shields.io/badge/platform-%20arm64%20|%20x64%20-teal?style=flat-square)](https://github.com/theojamesvibes/touchtheo/releases)
[![downloads](https://img.shields.io/github/downloads/theojamesvibes/touchtheo/total?style=flat-square)](https://github.com/theojamesvibes/touchtheo/releases)
[![sponsor](https://img.shields.io/github/sponsors/theojamesvibes?color=red&logo=github&style=flat-square)](https://github.com/sponsors/theojamesvibes)

**TouchTheo** is a Node.js application that utilizes Electron to create a kiosk mode window specifically designed for a Home Assistant dashboard.
This tool is packaged as a **.deb** file, making it easy to launch the kiosk application on any Debian based Linux [hardware](https://github.com/theojamesvibes/touchtheo/blob/main/HARDWARE.md) (e.g. **Raspberry Pi**) equipped with a **DSI or HDMI** Touch Display.
Additional releases for other Linux systems are available as **.zip** file.

[![display](https://raw.githubusercontent.com/theojamesvibes/touchtheo/main/img/display.png)](https://github.com/theojamesvibes/touchtheo/blob/main/img/display.png)

The current version is recorded in [VERSION](https://github.com/theojamesvibes/touchtheo/blob/main/VERSION); every release is documented in [CHANGELOG.md](https://github.com/theojamesvibes/touchtheo/blob/main/CHANGELOG.md), including which upstream **TouchKio** release each catch-up absorbed and which Raspberry Pi 5 divergences are deliberately kept.

This implementation addresses common issues encountered when using the built-in browser running in fullscreen mode on a Linux device with Touch Display.
Moreover, the device running the **kiosk application** also offers several **Home Assistant MQTT** sensors, enhancing it's functionality for automation purposes.

## Features
- [x] Fast and easy setup.
- [x] Remember login credentials.
- [x] Touch optimized web browsing.
- [x] Dynamic window status bar layout.
- [x] Side panel widget for kiosk control.
- [x] Navigation bar to switch between pages.
- [x] Adjustable browser zoom and theme support.
- [x] Extended touch screen wake-up functionality.
- [x] Remote controllable via MQTT.
  - [x] Toggle the on-screen keyboard.
  - [x] Touch display power and brightness.
  - [x] Manage kiosk window status and zoom.
  - [x] Screenshot image of the kiosk webview.
  - [x] Show network interfaces and addresses.
  - [x] List all available system package upgrades.
  - [x] Multi-webpage switching and url navigation.
  - [x] Volume control for connected audio outputs and microphone inputs.
  - [x] Execute system reboot and shutdown commands.
  - [x] Monitor battery, temperature, processor and memory usage.
  - [x] Ambient light (illuminance) sensor for connected light sensors.

The kiosk application can be executed with command line arguments to load a **Home Assistant dashboard in fullscreen** mode.
Additionally, a **MQTT endpoint** can be defined, allowing the application to provide controls and sensors for the Linux device and the connected Touch Display.

## Setup
Before you begin, make sure that you have a Linux device configured and operational with a [compatible](https://github.com/theojamesvibes/touchtheo/blob/main/HARDWARE.md) Touch Display.
This guide assumes that you are using a Raspberry Pi with the latest version of Raspberry Pi OS **(64-bit)**, along with a desktop environment (preferred using **labwc**).
However, the **.deb** setup procedure is also compatible with any other Debian based 64-bit system.

### Optional
To utilize the sensor features of your device through Home Assistant, it's essential to have a **MQTT broker running** and the **MQTT integration installed** on your Home Assistant instance.
This setup allows seamless communication between your kiosk device and Home Assistant, enabling **real-time data exchange**.

[![mqtt](https://raw.githubusercontent.com/theojamesvibes/touchtheo/main/img/mqtt.png)](https://github.com/theojamesvibes/touchtheo/blob/main/img/mqtt.png)

For a comprehensive guide on setting up MQTT with Home Assistant, please refer to the official documentation available here: https://www.home-assistant.io/integrations/mqtt.

## Installation
On the first run of the application, you will encounter a **setup procedure (CLI)** and the Home Assistant **login screen (UI)**.
It's recommended to create a dedicated Home Assistant user (local access only) for your kiosk device.

You might also need a physical keyboard or remote VNC access to input these credentials once.
If your hardware is [supported](https://github.com/theojamesvibes/touchtheo/blob/main/HARDWARE.md) you may be able to activate the on-screen keyboard using the side [widget](https://github.com/leukipp/touchkio/issues/16).
After the first login the Home Assistant credentials are stored inside the `~/.config/touchtheo/` folder.

#### Option 1 - The easy way
Run this command to download and install the latest **.deb** (arm64 or x64) release.
It will also create a systemd user file for auto-startup and will guide you through the setup process:
```bash
bash <(wget -qO- https://raw.githubusercontent.com/theojamesvibes/touchtheo/main/install.sh)
```
Make sure that you run this with your **standard user** and not with root (sudo).
If you are paranoid, or smart, or both, have a look into the [install.sh](https://github.com/theojamesvibes/touchtheo/blob/main/install.sh) script before executing external code on your machine.

The systemd **user service** is enabled by default and the kiosk application should start automatically the next time you boot.
If you need manual control use:
```bash
systemctl --user start|stop|status|restart touchtheo.service
```

<details><summary>Alternatives</summary><div>

#### Option 2 - The standard way
When connected via SSH, it's necessary to export the display variables first, as outlined in the [development](https://github.com/theojamesvibes/touchtheo?tab=readme-ov-file#development) section.
The [install.sh](https://github.com/theojamesvibes/touchtheo/blob/main/install.sh) script mentioned above performs the following tasks (and you just have to do it manually):
- [Download](https://github.com/theojamesvibes/touchtheo/releases/latest) the latest version file that is suitable for your architecture (arm64 or x64).
  - Debian (**deb**): Open a terminal and execute the following command to install the application, e.g: `sudo apt install ./touchtheo_1.x.x_arm64.deb && touchtheo --setup`
  - Others (**zip**): Extract the archive and run the binary, e.g: `unzip touchtheo-linux-x64-1.x.x.zip && cd touchtheo-linux-x64 && ./touchtheo --setup`
- If you just want to load a Home Assistant dashboard without further control you are good to go, e.g: `touchtheo --web-url=https://demo.home-assistant.io`
  - The `--web-url` doesn't necessarily need to be a Home Assistant url, any kind of website can be shown in kiosk mode.
  - Only when using the MQTT integration via `--mqtt-*`, a running Home Assistant instance is required.
- If you need the application to be automatically started on boot, create a systemd file.

#### Option 3 - The hard way
Pre-built release files are available for arm64 and x64 Linux systems.
If you are using a different architecture, you can still utilize this repository to build your own application.

For more information please refer to the [development](https://github.com/theojamesvibes/touchtheo?tab=readme-ov-file#development) section, however this will do the job:
```bash
yarn build
```

</div></details>

#### Update
If you have already installed TouchTheo and want to upgrade to the latest version, simply install the newer version over the existing one.

The [install.sh](https://github.com/theojamesvibes/touchtheo/blob/main/install.sh) script can also be run with arguments to update an existing installation without going through the full setup again:

| Argument | Description |
| --- | --- |
| `update` | Downloads and installs the latest `.deb` (skipped if already current), then restarts the service |
| `update-service` | Rewrites the systemd service file to the latest template and restarts the service — no download, useful after a service configuration change |

```bash
# Update the application binary
bash <(wget -qO- https://raw.githubusercontent.com/theojamesvibes/touchtheo/main/install.sh) update

# Update the service file only (no download)
bash <(wget -qO- https://raw.githubusercontent.com/theojamesvibes/touchtheo/main/install.sh) update-service
```

#### Migrating from TouchKio

If you are coming from an existing **TouchKio** installation, two scripts handle the full migration automatically.

> [!IMPORTANT]
> Run `migrate_from_touchkio.sh` first. Only run `cleanup_touchkio.sh` after confirming TouchTheo is working correctly. Cleanup is irreversible.

**Step 1 — migrate** (installs TouchTheo, carries over all settings):
```bash
bash <(wget -qO- https://raw.githubusercontent.com/theojamesvibes/touchtheo/main/migrate_from_touchkio.sh)
```

**Step 2 — cleanup** (removes TouchKio once you are satisfied):
```bash
bash <(wget -qO- https://raw.githubusercontent.com/theojamesvibes/touchtheo/main/cleanup_touchkio.sh)
```

Both scripts support a `--dry-run` flag that prints every action without executing anything — useful for reviewing the migration plan before committing:
```bash
wget -qO migrate_from_touchkio.sh https://raw.githubusercontent.com/theojamesvibes/touchtheo/main/migrate_from_touchkio.sh
bash migrate_from_touchkio.sh --dry-run
```

<details><summary>What the migration scripts do</summary><div>

**`migrate_from_touchkio.sh`** performs the following steps in order:

1. Validates TouchKio is installed and checks your architecture (`arm64` or `x64`)
2. Stops the `touchkio` systemd user service
3. Downloads and installs the latest TouchTheo `.deb` from GitHub Releases
4. Migrates `~/.config/touchkio/Arguments.json` → `~/.config/touchtheo/`
   - All WEB settings (`web_url`, `web_theme`, `web_zoom`, `web_widget`, `web_pager`) and MQTT connection settings (`mqtt_url`, `mqtt_user`, `mqtt_discovery`) are preserved exactly
   - The MQTT password is **automatically re-encrypted** for TouchTheo. Because the password uses AES-256-CBC with a key derived from your machine ID **and the app name**, a direct file copy would silently fail to decrypt on next launch. The script uses an inline Node.js snippet to decrypt with the TouchKio key and re-encrypt with the TouchTheo key — no password re-entry required
   - If re-encryption fails for any reason, the password field is removed and you will be prompted to re-enter it via `touchtheo --setup`
5. Carries over any custom `ExecStart` flags from `touchkio.service` (e.g. `--disable-features=UseDNSHttps,AsyncDns`, `--disable-gpu`) into the new `touchtheo.service`
6. Copies the DDC brightness cache (`Cache/Brightness.vcp`) if present, preserving your HDMI brightness setting
7. Enables and starts `touchtheo.service`

**`cleanup_touchkio.sh`** removes:
- `touchkio` apt/deb package (including any residual dpkg config state via `purge`)
- `~/.config/systemd/user/touchkio.service`
- `~/.config/touchkio/` directory (Arguments.json, Cache, logs)

The cleanup script checks that `touchtheo.service` is active before proceeding and asks for confirmation before deleting anything. Use `--force` to skip the confirmation prompts in automated environments.

</div></details>

## Configuration
Running `touchtheo --setup` will prompt you to enter arguments that will be used when the application starts without any specified arguments.
These default arguments are stored in `~/.config/touchtheo/Arguments.json`, where they can also be modified.

### WEB
The available arguments to control the kiosk application via terminal are as follows:
| Name                      | Default | Description                                                                                                |
| ------------------------- | ------- | ---------------------------------------------------------------------------------------------------------- |
| `--web-url` (Required)    | -       | Url of the Home Assistant instance<a id="ref1"></a><sup><a href="#foot1">[1]</a></sup> (HTTP(S)://IP:PORT) |
| `--web-theme` (Optional)  | `dark`  | Theme settings of the web browser (`light` or `dark`)                                                      |
| `--web-zoom` (Optional)   | `1.25`  | Zoom settings of the web browser (`1.0` is `100%`)                                                         |
| `--web-widget` (Optional) | `true`  | Enables the sidebar widget (`true` or `false`)                                                             |
| `--web-pager` (Optional)  | `true`  | Enables the sidebar pager (`true` or `false`)                                                              |

These arguments allow you to customize the appearance of the web browser view.

For example:
```bash
touchtheo --web-url=http://192.168.1.42:8123 --web-theme=light --web-zoom=1.0
```

> <a id="foot1"></a><a href="#ref1">[1]</a>: This doesn't necessarily have to be a Home Assistant Url.
> You can configure multiple pages by separating them with a comma:
> `touchtheo --web-url=https://demo.home-assistant.io,https://demo.immichkiosk.app`.

In the `~/.config/touchtheo/Arguments.json` file:
```json
{
  "web_url": [
    "https://demo.home-assistant.io",
    "https://demo.immichkiosk.app"
  ]
}
```

### MQTT
To broadcast your local sensor data to Home Assistant, you can use the following arguments, which require a running MQTT broker:
| Name                          | Default         | Description                                                                              |
| ----------------------------- | --------------- | ---------------------------------------------------------------------------------------- |
| `--mqtt-url` (Required)       | -               | Url of the MQTT broker instance (MQTT(S)://IP:PORT)                                      |
| `--mqtt-user` (Required)      | -               | Username which is available in Home Assistant (e.g. create a user named `kiosk`)         |
| `--mqtt-password` (Required)  | -               | The password of the user (e.g. use `password`, because it's secure and easy to remember) |
| `--mqtt-discovery` (Optional) | `homeassistant` | The discovery prefix for MQTT (`homeassistant` works with default setups)                |

When you start the application with the MQTT arguments, the Home Assistant auto-discovery feature will automatically add controls and sensors that can be used for further integration.
You can find them under **Settings** -> **Devices and Services** -> **Devices** by searching for **TouchTheo**.

For example:
```bash
touchtheo --web-url=http://192.168.1.42:8123 --mqtt-url=mqtt://192.168.1.42:1883 --mqtt-user=kiosk --mqtt-password=password
```

Among the auto-discovered entities are a few worth calling out:
- **Widget** / **Pager** (select) — `Enabled`/`Disabled` at runtime, so you can flip the side-panel widget or the page switcher on to troubleshoot a dashboard and back off without editing `--web-widget`/`--web-pager` and restarting ([touchkio#168](https://github.com/leukipp/touchkio/issues/168)). The Pager entity only exists when more than one `--web-url` is configured.
- **Display** (light) — brightness now accepts **0** to switch PWM/sysfs backlights and `ddcutil` displays fully off, not just down to the minimum ([touchkio#190](https://github.com/leukipp/touchkio/issues/190)).
- **Package Upgrades** (sensor) — on headless Raspberry Pi OS nothing refreshes the apt index automatically, so this used to stay at `0`. TouchTheo now runs a background `apt-get update` (at most twice a day, only when it has sudo rights) so the count reflects reality ([touchkio#213](https://github.com/leukipp/touchkio/issues/213)).
- **App** (update) — the update entity is now always published, so Home Assistant tells you a newer TouchTheo release exists even on a device that cannot install it itself. The **Install** button only appears when the device was installed from the `.deb`, runs `touchtheo.service` and has password-less `sudo apt` rights ([touchkio#70](https://github.com/leukipp/touchkio/issues/70)).
- **Screenshot** — published **non-retained** and only when the image actually changed. A retained screenshot survives a broker restart and makes Home Assistant show a stale image. The former **Heartbeat** sensor was removed in 1.7.0 (upstream [touchkio#242](https://github.com/leukipp/touchkio/issues/242)); use **Last Active** or the device availability instead.
- **Discovery survives a broker restart** (1.7.2) — every retained discovery config and state is published again on each MQTT reconnect and whenever Home Assistant announces itself on `homeassistant/status`, so the entities come back by themselves if the broker lost its retained messages (upstream [touchkio#290](https://github.com/leukipp/touchkio/issues/290)).
- **Sensor metadata** (1.7.1) — temperature, usage, battery and illuminance sensors carry a `state_class` (and `device_class` where one exists), so Home Assistant records long-term statistics for them; Up Time and Last Active are `duration` sensors; Model, Serial Number, Host Name, Network Address, Up Time and Memory Size are listed under *Diagnostic*. Entity IDs are unchanged.

Any of these can be turned off by adding its key (e.g. `mqtt_widget`, `mqtt_pager`, `mqtt_package_upgrades`) to the `app_disable` list in `Arguments.json`.

### Flags
These flags are primarily meant for development and debugging, but may also come in handy for some special use cases.
They can be added into `Arguments.json`, but may change in future versions.

| Name            | Default      | Description                                                                |
| --------------- | ------------ | -------------------------------------------------------------------------- |
| `--app-kiosk`   | `fullscreen` | Initial window status (`framed`, `fullscreen`, `maximized` or `minimized`) |
| `--app-reset`   | -            | Reset stored data (`session` or `arguments`)                               |
| `--app-disable` | -            | List of disabled features (`web_*` or `mqtt_*`)                            |
| `--app-early`   | -            | Include pre-release versions for app updates                               |
| `--app-debug`   | -            | Opens dev tools and raises the log level                                   |

`app_disable` also accepts `web_touch` (do not emulate touch events for the mouse) and `web_wake` (do not swallow the first tap that wakes a dark display).

For example:
```bash
touchtheo --web-url=http://192.168.1.42:8123 --app-kiosk=framed --app-disable=mqtt_screenshot,web_touch
```

In the `~/.config/touchtheo/Arguments.json` file:
```json
{
  "app_kiosk": "framed",
  "app_disable": [
    "mqtt_screenshot",
    "web_touch"
  ]
}
```

## User Interface
TouchTheo provides a simple webview window designed specifically for Touch Displays. Electron apps are known to be resource intensive due to their architecture and the inclusion of a full web browser environment. If you just run the kiosk application without other heavy loads, everything should run smoothly.

### Keyboard Shortcuts
The application also supports basic shortcuts to enhance navigation and usability for users who prefer or require non-touch input methods:
| Name                        | Description                  |
| --------------------------- | ---------------------------- |
| `Control+Left`              | Navigate to previous page    |
| `Control+Right`             | Navigate to next page        |
| `Control+Num_Subtract`      | Decrease the page zoom       |
| `Control+Num_Add`           | Increase the page zoom       |
| `Alt+Left`/`Mouse+Back`     | Navigate backward in history |
| `Alt+Right`/`Mouse+Forward` | Navigate forward in history  |

## Development
To create your own local build, you first need to install [Node.js](https://pimylifeup.com/raspberry-pi-nodejs) and [Yarn](https://classic.yarnpkg.com/lang/en/docs/install).

Clone this repository and run `yarn install` to install the dependencies.
Then use `yarn start` to execute the start script located in the [package.json](https://github.com/theojamesvibes/touchtheo/blob/main/package.json) file.
There you may want to adjust the `--web-url` and other arguments for development runs.

If you access your device over SSH, make sure to export the display variables so the kiosk application can launch in the desktop environment.
```bash
export DISPLAY=":0"
export WAYLAND_DISPLAY="wayland-0"
```
To make this permanent, consider adding the export variables into the `~/.bashrc` file.

### Extensions

<details><summary>You probably won't need this.</summary><div></br>

Incorporating custom extensions and external hardware (like motion sensors, ultrasonic sensors, cameras, relays and switches) via **Raspberry Pi's GPIO/USB** involves several steps.
While using external sensors that directly integrate with Home Assistant and by utilizing automation's to interact with **TouchTheo via MQTT** is generally easier and **recommended**, here's a rough guide on how to proceed with custom hardware integration:

1. **Install Node.js library**: Use Yarn to add a library that can interact with your hardware (GPIO, USB, etc.):
    ```bash
    yarn add [package-name]
    ```
    This will update the `package.json` file with the required dependencies.

2. **Import the library**: Open the `hardware.js` file and import the library using:
    ```javascript
    const package = require("[package-name]");
    ```
    Then implement your custom methods and logic to handle the hardware. Don't forget to export the methods at the end of the file:
    ```javascript
    module.exports = { ... };
    ```

3. **Expose sensors via MQTT**: If you want to publish sensor data through MQTT, implement some init and update methods in the `integration.js` file:
    ```javascript
    const initCustomSensor = (client) => { ... }
    const updateCustomSensor = (client) => { ... }
    ```
    To get started have a look at the existing methods. Don't forget to call the custom sensor initialization method inside the global init method, where the MQTT connection is established:
    ```javascript
    const init = async (args) => { ... }
    ```
    From there, you will need to further refine your code by tinkering with sensor updates. This can be achieved through either periodic update calls or event based triggers.

</div></details>

### The nitty gritty

<details><summary>Don't waste your time reading this.</summary><div></br>

The Raspberry Pi's **build-in on-screen keyboard** named `squeekboard` (it squeaks because some _Rust_ got inside), is specifically designed for Wayland environments and features a **D-Bus interface** that allows applications to show or hide the keyboard as needed.
The kiosk application interacts with squeekboard via the `D-Bus` object path `/sm/puri/OSK0`, enabling the keyboard to be hidden or shown based on **MQTT** user input or system events.

The Raspberry Pi's **build-in screen blanking** function uses the command `swayidle -w timeout 600 'wlopm --off \*' resume 'wlopm --on \*' &` inside `~/.config/labwc/autostart` to blank the screen after **10 minutes**.
The `wlopm --off \*` command changes the `/sys/class/backlight/*/bl_power` value to **4**, when setting the value to **0** the screen will turn on again.
However, `swayidle` still seems to consider the screen to be off and as a result it will not turn off again unless there is some interaction in the meantime.

When using Raspberry Pi OS with labwc/Wayland **and `wayvnc`**, display power control through `wlopm` fails while a VNC client is actively connected.
In that state `wlopm --off DSI-2` / `wlopm --on DSI-2` return `ERROR: Setting power mode for output 'DSI-2' failed.` — the active VNC screen-capture session holds the output.
Disconnecting the VNC client restores `wlopm` without rebooting or restarting TouchTheo.
If display power is automated from Home Assistant, avoid relying on display on/off while a VNC session is live, or verify that the requested state was actually applied ([touchkio#210](https://github.com/leukipp/touchkio/issues/210)).

When using the MQTT integration, the kiosk application must be able to **detect changes** made on the **device** itself.
I managed to achieve this for the `/sys/class/backlight/*/brightness` file by implementing a simple `fs.watch(..)` file listener.
However, I found that it **never triggered** for the `/sys/class/backlight/*/bl_power` or the `/sys/class/drm/*/dpms` file.
Although the file content changes, none of the filesystem listeners where fired.
This could be due to `swayidle`/`wlopm` performing write actions at a deeper level that are not detectable by file listeners.

As a result, I went for a **polling solution**, checking the state of the `/sys/class/backlight/*/brightness` and `/sys/class/drm/*/dpms` file **every second** for any changes.
In case `ddcutil` is installed the file `~/.config/touchtheo/Cache/Brightness.vcp` will be written/monitored to support brightness support for HDMI screens.
While I understand this is not ideal, it's necessary to ensure proper functionality.

The display power status and brightness can be adjusted via the MQTT integration.
**Support** for changing the power status on **DSI and HDMI** displays is achieved by checking for connected screens in `/sys/class/drm/*/status`.
Support for changing the brightness of a connected display is implemented by using `sudo tee /sys/class/backlight/*/brightness` or `sudo ddcutil setvcp 10`.
In cases where no supported backlight device is found, the Home Assistant light entity will only show an on/off switch without brightness control.

Keep in mind that default arguments are stored as plain text in `~/.config/touchtheo/Arguments.json`.
This file also includes the **MQTT user password**, which is somewhat obfuscated/encrypted, but in a way that it could be easily reverse engineered.
Implementing stronger **security measures** would complicate the setup process and could discourage some users from configuring the application properly.
When using the kiosk application without initializing the default arguments, you will need to provide them with every command.
This means that the password may be stored as plain text in various files, such as `touchtheo.service`, `~/.bash_history`, etc.

To address the problem where the first **touch** on a **turned-off screen** may trigger a **click event** (which could inadvertently activate Home Assistant actions), a workaround needed to be implemented.
When the screen **turns on/off**, the timestamps of these events are recorded.
If a touch event is detected and the **timestamp** of the **last screen-off** is more recent than the **last screen-on** timestamp, the touch event is discarded and the screen is turned on instead.
From that point onward, subsequent touch interactions will function normally as expected.

Additionally, to address the problem that scrolling only works with the **web browser scrollbar** on the right, the application is configured to **simulate a touch device** using `Emulation.setEmitTouchEventsForMouse`.
This adjustment provides a user experience similar to that of a proper mobile device.

</div></details>

## Issues
> [!NOTE]
> ### Please read the hardware [FAQ](https://github.com/theojamesvibes/touchtheo/blob/main/HARDWARE.md#faq) section first if you encounter any issues.

All TouchTheo output goes to the **systemd journal** — no log files are written to disk. To follow the live log:
```bash
journalctl --user -u touchtheo.service -f
```

To review recent output without following:
```bash
journalctl --user -u touchtheo.service -n 100 --no-pager
```

For basic debugging **(TouchTheo)**, stop the service and launch `touchtheo` directly on the terminal with the display variables exported:
```bash
systemctl --user stop touchtheo.service
DISPLAY=:0 WAYLAND_DISPLAY=wayland-0 XDG_RUNTIME_DIR=/run/user/$(id -u) /usr/bin/touchtheo
```

If you need to debug the webview **(Chrome DevTools)** use `touchtheo --app-debug`.

In case [undocumented problems](https://github.com/theojamesvibes/touchtheo/blob/main/HARDWARE.md#faq) arise, please [create an issue](https://github.com/theojamesvibes/touchtheo/issues) and include the output of `touchtheo --version`, additional information about your system (such as operating system, hardware, etc.), and any relevant log files.

### Rotation troubleshooting

If you upgrade Raspberry Pi OS (especially across the **wayfire → labwc** compositor switch), display rotation set in `~/.config/wayfire.ini` or via `display_rotate=` in `/boot/firmware/config.txt` will stop applying. labwc reads completely different config files, and even after the screen rotates correctly the touch input often stays mapped to the unrotated coordinate space.

The walkthrough below is for a Raspberry Pi 5 with a DSI touchscreen on current Pi OS Bookworm (labwc as the Wayland compositor). Adapt output names to whatever `wlr-randr` reports on your hardware.

**1. Confirm you're on labwc and identify outputs**

Over SSH, the Wayland environment isn't set automatically — export it before calling Wayland tools:

```bash
export XDG_RUNTIME_DIR=/run/user/$(id -u)
export WAYLAND_DISPLAY=$(basename "$(ls /run/user/$(id -u)/wayland-* 2>/dev/null | head -1)")
ps -ef | grep -E "labwc|wayfire" | grep -v grep
wlr-randr
```

Note the output name of the touchscreen (typically `DSI-2` for the official Pi DSI panel) and any unused secondary outputs (often `HDMI-A-1`).

**2. Apply rotation live to test**

```bash
wlr-randr --output DSI-2 --transform 90 --output HDMI-A-1 --off
```

`--transform 90` is 90° clockwise. The screen should rotate immediately. If touch input now lands in the wrong place, that's expected — fixed in step 4.

**3. Persist the rotation via labwc autostart**

```bash
mkdir -p ~/.config/labwc
cat >> ~/.config/labwc/autostart <<'EOF'
wlr-randr --output DSI-2 --transform 90 --output HDMI-A-1 --off &
EOF
chmod +x ~/.config/labwc/autostart
```

This runs at every labwc session start. If `~/.config/labwc/autostart` already contains other entries (e.g. a `swayidle` line), `cat >>` appends rather than replacing.

**4. Fix touch input mapping**

labwc 0.8.x's `<libinput><mapToOutput>` element in `rc.xml` is unreliable on rotated outputs in current Pi OS Bookworm. The bulletproof fallback is a udev rule that applies a calibration matrix at the libinput layer:

First identify the touch device name:

```bash
sudo libinput list-devices | awk '/^Device:/{d=$0} /Capabilities:.*touch/{print d}'
```

Then write a udev rule using that exact name:

```bash
sudo tee /etc/udev/rules.d/99-touchscreen-rotation.rules >/dev/null <<'EOF'
ATTRS{name}=="Goodix Capacitive TouchScreen", ENV{LIBINPUT_CALIBRATION_MATRIX}="0 -1 1 1 0 0"
EOF
sudo udevadm control --reload-rules
sudo reboot
```

(Replace `Goodix Capacitive TouchScreen` with whatever your `libinput list-devices` reported.)

The reboot is needed — the calibration matrix is read when the input device is created, so re-triggering udev alone usually doesn't pick it up.

**5. If touch is still off, swap the matrix**

The right matrix depends on how your panel is physically oriented vs. the `wlr-randr` transform:

| Touch rotation needed | Matrix |
|---|---|
| 90° clockwise | `0 1 0 -1 0 1` |
| 180° | `-1 0 1 0 -1 1` |
| 90° counter-clockwise | `0 -1 1 1 0 0` |

Empirically, on the Pi DSI panel rotated 90° clockwise via `wlr-randr --transform 90`, the touch matrix that matched the physical orientation was the **counter-clockwise** one (`0 -1 1 1 0 0`) — the panel's native scan direction differs from the libinput coordinate convention. If your first attempt is rotated wrong, try the matrix one row up or down in the table above.

## Changes from TouchKio

TouchTheo is a fork/clean copy of **[TouchKio](https://github.com/leukipp/touchkio)** by [@leukipp](https://github.com/leukipp), targeted specifically at Raspberry Pi 5 and optimised for performance. The following changes were made relative to the upstream codebase:

### Raspberry Pi 5 improvements
- **RP1 thermal zone** — added `rp1_thermal` to the CPU temperature detection list, which is the primary thermal zone exposed by the Raspberry Pi 5's RP1 I/O chip
- **Session type detection** — `XDG_SESSION_TYPE` environment variable is now the primary source for Wayland/X11 detection (always set correctly on Raspberry Pi OS Bookworm); `loginctl` is retained as a fallback. This prevents silent failures when `loginctl` is not yet fully initialised at startup
- **RPi5 dev script** — added `start:rpi5` npm script with `--enable-features=VaapiVideoDecodeLinuxGL` for hardware-accelerated video decode on RPi5

### Optimisations
- **Static value memoization** — `getModel`, `getVendor`, `getSerialNumber`, and `getMachineId` each read from `/sys` or `/etc` exactly once and cache the result for the process lifetime
- **Command probe caching** — `commandExists` and `sudoRights` results are cached; both are called repeatedly during init but the answers cannot change at runtime
- **Responsive CPU metric** — `getProcessorUsage` now uses the 1-minute load average (`os.loadavg()[0]`) instead of the 5-minute average, giving more timely readings on a kiosk display
- **Package upgrade check** — `checkPackageUpgrades` now uses `spawnSync` with `stdio: ['ignore', 'pipe', 'ignore']` instead of appending `"2>/dev/null"` as a shell argument, which only worked by accident via `execSync` shell pass-through
- **Reserved word fix** — renamed the `interface` loop variable in `getNetworkAddresses` to `iface` (`interface` is a reserved word in strict-mode JavaScript)
- **Dynamic error URL** — the TLS certificate error message in `webview.js` now uses `APP.issues` instead of a hardcoded upstream GitHub URL

## Credits

### Full Code Attribution — TouchKio

TouchTheo began as a fork of **[TouchKio](https://github.com/leukipp/touchkio)**, an outstanding open-source project by [@leukipp](https://github.com/leukipp) (leukipp), and owes its foundation entirely to that work.

Since the fork, TouchTheo has grown into an actively maintained and modernised project in its own right — with Raspberry Pi 5 optimisations, robust systemd service integration, seamless migration tooling, persistent logging, and a series of stability fixes that make it production-ready as a always-on kiosk. The codebase has been meaningfully extended and stabilised beyond the upstream baseline.

That said, none of this would exist without TouchKio. If TouchTheo is useful to you, please star and support the original project:

> **[https://github.com/leukipp/touchkio](https://github.com/leukipp/touchkio)** — original TouchKio repository  
> Licensed under the [MIT License](https://github.com/leukipp/touchkio/blob/main/LICENSE)

The original TouchKio credits are preserved below.

---

[Inspired by](https://www.jeffgeerling.com/blog/2024/home-assistant-and-carplay-pi-touch-display-2) the one and only Raspberry Pi Master, Jeff Geerling ([@geerlingguy](https://github.com/geerlingguy)).

Thanks to Sebastian ([@pdsccode](https://github.com/pdsccode)) for his contributions on issues and [community](https://community.home-assistant.io/t/kiosk-mode-for-raspberry-pi-with-touch-display/821196) discussions.

## License
[MIT](https://github.com/theojamesvibes/touchtheo/blob/main/LICENSE)
