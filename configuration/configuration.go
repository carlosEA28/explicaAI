package configuration

import (
	"context"
	"errors"
	"os"

	"github.com/diegofsousa/explicAI/internal/infrastructure/log"
	"github.com/spf13/viper"
)

const (
	openAiApiKeyEnvKey       = "OPENAI_API_KEY"
	openAiApiKeyLegacyEnvKey = "OPEN_AI_API_KEY"
)

var (
	config = viper.New()
)

func Init() *viper.Viper {
	defaultConfigs()
	readEnvFile()
	config.AutomaticEnv()

	if getOpenAiApiKey(config) == "" {
		log.LogError(context.Background(), "OPENAI_API_KEY is not set",
			errors.New("open ai api key is required"))
	}

	return config
}

func readEnvFile() {
	config.SetConfigFile(".env")
	config.SetConfigType("env")

	if err := config.ReadInConfig(); err != nil && !errors.Is(err, os.ErrNotExist) {
		log.LogError(context.Background(), "error reading .env file", err)
	}
}

func getOpenAiApiKey(config *viper.Viper) string {
	apiKey := config.GetString(openAiApiKeyEnvKey)
	if apiKey != "" {
		return apiKey
	}

	return config.GetString(openAiApiKeyLegacyEnvKey)
}

func defaultConfigs() {
	config.SetDefault("server.host", "0.0.0.0:8080")
	config.SetDefault("app.name", "explicAI")
	config.SetDefault("whisper.name", "whisper")
	config.SetDefault("whisper.url", "api.openai.com")
	config.SetDefault("whisper.host", "https://api.openai.com")
	config.SetDefault("whisper.timeout", 30000)
	config.SetDefault("whisper.model", "whisper-1")
	config.SetDefault("chatgpt.name", "chatgpt")
	config.SetDefault("chatgpt.url", "api.openai.com")
	config.SetDefault("chatgpt.host", "https://api.openai.com")
	config.SetDefault("chatgpt.timeout", 30000)
	config.SetDefault("chatgpt.model", "gpt-4o")
	config.SetDefault("database.url", "postgres://admin:admin@localhost:5432/explicai")
}
