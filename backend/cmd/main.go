package main

import (
	"context"
	"os"
	"os/signal"
	"syscall"

	"github.com/carlosEA28/explicaAI/configuration"
	"github.com/carlosEA28/explicaAI/internal/infrastucture/logs"
)

func main() {
	shutDown()
}

func shutDown() {

	go func() {
		server := configuration.NewApplication()
		server.Start()
	}()

	signalShutdown := make(chan os.Signal, 2)
	signal.Notify(signalShutdown, syscall.SIGINT, syscall.SIGTERM)
	switch <-signalShutdown {
	case syscall.SIGINT:
		logs.LogInfo(context.Background(), "SIGINT received, shutting down")
		os.Exit(0)
	case syscall.SIGTERM:
		logs.LogInfo(context.Background(), "SIGTERM received, shutting down")
		os.Exit(0)
	}
}
