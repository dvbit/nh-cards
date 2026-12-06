# @req HST-001, HST-003, HST-006
"""NH: a full-screen Home Assistant panel (primary) and Lovelace cards (secondary).

One install gives both hosts: the integration serves the bundle, registers the panel and loads the
bundle on every page, so `custom:nh-<card>` is available in ordinary dashboards without a manual
Lovelace resource. In development `dev_url` points at the vite dev server instead (HST-006).

configuration.yaml:

    nh:
      dev_url: http://192.168.1.10:5173/@vite-ignore   # optional, development only
      layout_file: nh-layout.yaml                       # optional, relative to the config folder
"""
from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType
from homeassistant.util.yaml import load_yaml

from .const import (
    BUNDLE,
    CONF_DEV_URL,
    CONF_ICON,
    CONF_LAYOUT_FILE,
    CONF_REQUIRE_ADMIN,
    CONF_TITLE,
    DEFAULT_LAYOUT_FILE,
    DOMAIN,
    PANEL_ELEMENT,
    PANEL_PATH,
    URL_BASE,
)

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = vol.Schema(
    {
        DOMAIN: vol.Schema(
            {
                vol.Optional(CONF_DEV_URL): cv.url,
                vol.Optional(CONF_LAYOUT_FILE, default=DEFAULT_LAYOUT_FILE): cv.string,
                vol.Optional(CONF_TITLE, default="NH"): cv.string,
                vol.Optional(CONF_ICON, default="mdi:home-variant-outline"): cv.icon,
                vol.Optional(CONF_REQUIRE_ADMIN, default=False): cv.boolean,
            }
        )
    },
    extra=vol.ALLOW_EXTRA,
)


def _version() -> str:
    manifest = json.loads((Path(__file__).parent / "manifest.json").read_text(encoding="utf-8"))
    return str(manifest.get("version", "0"))


def _load_layout(path: Path) -> dict[str, Any]:
    """Reads nh-layout.yaml; a missing file is an empty layout (the panel shows its empty state)."""
    if not path.exists():
        return {}
    data = load_yaml(str(path))
    return data if isinstance(data, dict) else {}


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Registers the bundle, the panel and the card resource."""
    conf = config.get(DOMAIN)
    if conf is None:
        return True

    www = Path(__file__).parent / "www"
    dev_url: str | None = conf.get(CONF_DEV_URL)

    if dev_url:
        module_url = dev_url
    else:
        if not (www / BUNDLE).exists():
            _LOGGER.error("%s/%s not found: run `npm run build` in the nh-cards repository", www, BUNDLE)
            return False
        await hass.http.async_register_static_paths([StaticPathConfig(URL_BASE, str(www), cache_headers=False)])
        module_url = f"{URL_BASE}/{BUNDLE}?v={_version()}"

    layout = await hass.async_add_executor_job(_load_layout, Path(hass.config.path(conf[CONF_LAYOUT_FILE])))

    # Lovelace host: the bundle loads on every page, so custom:nh-<card> works in any dashboard
    frontend.add_extra_js_url(hass, module_url)

    # Panel host: the full-screen app in the sidebar
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name=PANEL_ELEMENT,
        frontend_url_path=PANEL_PATH,
        module_url=module_url,
        sidebar_title=conf[CONF_TITLE],
        sidebar_icon=conf[CONF_ICON],
        require_admin=conf[CONF_REQUIRE_ADMIN],
        config={"layout": layout},
        embed_iframe=False,
    )
    return True
