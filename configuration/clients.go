package configuration

import (
	"github.com/diegofsousa/explicAI/internal/gateway/audiotranscript"
	"github.com/diegofsousa/explicAI/internal/gateway/summarize"
	"github.com/diegofsousa/explicAI/internal/infrastructure/clients/chatgpt"
	"github.com/diegofsousa/explicAI/internal/infrastructure/clients/whisper"
	"github.com/spf13/viper"
)

type Clients struct {
	AudioTranscript audiotranscript.AudioTranscript
	Summarize       summarize.Summarize
}

func GetClients(config *viper.Viper) *Clients {
	apiKey := getOpenAiApiKey(config)

	return &Clients{
		AudioTranscript: buildWhisperClient(config.Sub("whisper"), apiKey),
		Summarize:       buildChatgptClient(config.Sub("chatgpt"), apiKey),
	}
}

func buildWhisperClient(config *viper.Viper, apiKey string) audiotranscript.AudioTranscript {
	return whisper.NewClient(
		config.GetString("name"),
		config.GetString("host"),
		apiKey,
		config.GetString("model"),
		config.GetInt64("timeout"),
	)
}

func buildChatgptClient(config *viper.Viper, apiKey string) summarize.Summarize {
	return chatgpt.NewClient(
		config.GetString("name"),
		config.GetString("host"),
		apiKey,
		config.GetString("model"),
		config.GetInt64("timeout"),
	)
}
