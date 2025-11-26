"""Widgets personnalisés pour Helix Nexus."""

from __future__ import annotations

from typing import Iterable, List, Sequence

from textual import events
from textual.app import ComposeResult
from textual.containers import Container, Horizontal, Vertical
from textual.message import Message
from textual.reactive import reactive
from textual.widgets import Static


class OrbitPanel(Static):
    """Panel circulaire stylisé pour une orbit."""

    orbit = reactive("core")
    title = reactive("CORE")

    class Action(Message):
        def __init__(self, orbit: str, action: str) -> None:
            self.orbit = orbit
            self.action = action
            super().__init__()

    def __init__(self, orbit: str, title: str, **kwargs) -> None:
        super().__init__(**kwargs)
        self.orbit = orbit
        self.title = title

    def compose(self) -> ComposeResult:  # type: ignore[override]
        yield Static(self.title, classes="orbit-title")
        yield Container(
            Static("Flux en attente...", classes="orbit-feed"),
            classes="orbit-body",
        )

    def update_payload(self, text: str) -> None:
        body = self.query_one(".orbit-feed", Static)
        body.update(text)

    async def on_click(self, _: events.Click) -> None:
        await self.emit(self.Action(self.orbit, "focus"))


class AgentOverlay(Static):
    """Affiche les suggestions IA."""

    suggestion = reactive("En attente de l'agent IA...")

    def compose(self) -> ComposeResult:  # type: ignore[override]
        yield Static("Spectre Recon", classes="agent-name")
        yield Static(self.suggestion, classes="agent-summary")

    def update_suggestion(self, text: str) -> None:
        self.suggestion = text


class OrbitLayout(Container):
    """Ensemble complet des orbites."""

    ORBITS: Sequence[tuple[str, str]] = (
        ("core", "CORE"),
        ("recon", "RECON"),
        ("exploit", "EXPLOIT"),
        ("post", "POST"),
    )

    def compose(self) -> ComposeResult:  # type: ignore[override]
        rows: List[Horizontal] = []
        paired = list(self.ORBITS)
        for chunk in range(0, len(paired), 2):
            hline = Horizontal(classes="orbit-row")
            for orbit, title in paired[chunk : chunk + 2]:
                hline.mount(
                    OrbitPanel(
                        orbit=orbit,
                        title=title,
                        classes="orbit-panel",
                        id=f"orbit-{orbit}",
                    )
                )
            rows.append(hline)

        core_overlay = AgentOverlay(id="agent-overlay")
        yield Vertical(*rows, core_overlay, classes="orbit-layout")

