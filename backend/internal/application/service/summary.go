package service

import (
	"context"

	audiotranscript "github.com/carlosEA28/explicaAI/internal/gateway/audioTranscript"
	"github.com/carlosEA28/explicaAI/internal/gateway/repository"
	"github.com/carlosEA28/explicaAI/internal/gateway/summarize"
	"github.com/google/uuid"
)

type SummaryUseCase interface {
	CreateSummaryAndTriggerAIProccess(ctx context.Context, audio []byte) (*SummarySimpleOutput, error)
	ListSummaries(ctx context.Context) (*SummaryListOutput, error)
	GetSummaryByExternalID(ctx context.Context, externalID uuid.UUID) (*SummaryDetailedOutput, error)
	DeleteSummaryByExternalID(ctx context.Context, externalID uuid.UUID) error
}

type SummarySimpleOutput = repository.SummaryCreateOutput
type SummaryListOutput = []repository.SummaryOutput
type SummaryDetailedOutput = repository.SummaryOutput

type Summary struct {
	audioTranscript audiotranscript.AudioTranscript
	summarize       summarize.Summarize
	repository      repository.Repository
}

func NewSummary(
	audioTranscript audiotranscript.AudioTranscript,
	summarize summarize.Summarize,
	repository repository.Repository,
) *Summary {
	return &Summary{
		audioTranscript: audioTranscript,
		summarize:       summarize,
		repository:      repository,
	}
}
