"""Application Textual Helix Nexus."""

from __future__ import annotations

import asyncio
from typing import Optional

from textual import on
from textual.app import App, ComposeResult
from textual.binding import Binding
from textual.widgets import Footer, Header, Static

from . import databus
from .widgets import AgentOverlay, OrbitPanel, OrbitLayout


class NexusApp(App[None]):
    """Application principale."""

    CSS_PATH = "offsec_tui/styles.tcss"
    BINDINGS = [
        Binding("space", "palette", "Palette Nexus"),
        Binding("ctrl+r", "orbit('recon')", "Recon"),
        Binding("ctrl+e", "orbit('exploit')", "Exploit"),
        Binding("ctrl+p", "orbit('post')", "Post"),
        Binding("ctrl+m", "toggle_mock", "Mock Feed"),
    ]

    use_mock_feed = False
    _feed_task: Optional[asyncio.Task] = None

    def compose(self) -> ComposeResult:  # type: ignore[override]
        yield Header(show_clock=True)
        yield OrbitLayout()
        yield Footer()

    async def on_mount(self) -> None:
        await self._start_feed()

    async def _start_feed(self) -> None:
        if self._feed_task:
            self._feed_task.cancel()
        self._feed_task = asyncio.create_task(self._consume_events())

    async def _consume_events(self) -> None:
        async with databus.nexus_feed(mock=self.use_mock_feed) as stream:
            async for event in stream:
                self.call_from_thread(self._dispatch_event, event)

    def _dispatch_event(self, event: databus.NexusEvent) -> None:
        panel = self.query_one(f"#orbit-{event.orbit}", OrbitPanel)
        panel.update_payload(f"{event.kind.upper()} ▸ {event.payload}")
        if event.orbit == "exploit":
            agent = self.query_one("#agent-overlay", AgentOverlay)
            agent.update_suggestion(f"Suggestion IA: {event.payload}")

    def action_palette(self) -> None:
        self.bell()

    def action_orbit(self, orbit: str) -> None:
        try:
            self.query_one(f"#orbit-{orbit}", OrbitPanel).scroll_visible()
        except Exception:
            pass

    def action_toggle_mock(self) -> None:
        self.use_mock_feed = not self.use_mock_feed
        self.call_after_refresh(self._start_feed)

    @on(OrbitPanel.Action)
    def handle_orbit_focus(self, message: OrbitPanel.Action) -> None:
        self.action_orbit(message.orbit)


def run() -> None:
    NexusApp().run()


if __name__ == "__main__":
    run()




