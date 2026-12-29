"""
Clean interface for future PyTorch / ONNX voice-cloning detection,
speaker embedding verification, and contextual risk policy engine.

NO fake predictions are generated here.
"""

from abc import ABC, abstractmethod
from typing import Any


class VoiceSecurityPipeline(ABC):
    @abstractmethod
    def analyze(self, audio_bytes: bytes, metadata: dict[str, Any]) -> dict[str, Any]:
        """Run DSP -> AI detection -> speaker check -> risk policy -> action."""


class UnconfiguredPipeline(VoiceSecurityPipeline):
    def analyze(self, audio_bytes: bytes, metadata: dict[str, Any]) -> dict[str, Any]:
        raise NotImplementedError(
            "No trained PyTorch/ONNX model weights are mounted in this scaffold. "
            "Implement a concrete VoiceSecurityPipeline subclass once validated weights are ready."
        )
