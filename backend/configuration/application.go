package configuration

import (
	"context"
	"database/sql"
	"log"
	"net/http"

	"github.com/carlosEA28/explicaAI/internal/infrastucture/api"
	"github.com/carlosEA28/explicaAI/internal/infrastucture/database"
	"github.com/carlosEA28/explicaAI/internal/infrastucture/logs"
	"github.com/google/uuid"
	"github.com/labstack/echo/v5"
	"github.com/labstack/echo/v5/middleware"
	"go.uber.org/zap"
)

type Application struct {
	server *echo.Echo
	db     *sql.DB
}

func NewApplication() *Application {
	ctx := context.Background()

	db, err := database.OpenPostgres(ctx)
	if err != nil {
		log.Fatal(err)
	}

	server := echo.New()
	api.NewExplicaServer(db).Register(server)

	config := echo.StartConfig{
		HideBanner: true,
		HidePort:   true,
	}

	// Iniciar o servidor com a configuração
	go func() {
		if err := config.Start(ctx, server); err != nil {
			log.Fatal(err)
		}
	}()

	logger := logs.StartLog()

	initMiddlewares(server, logger)

	return &Application{server: server, db: db}
}

func (a *Application) Start() {
	ctx := context.Background()
	logs.LogInfo(ctx, "App Running")
	defer func() {
		if err := a.db.Close(); err != nil {
			logs.LogWarn(ctx, "error closing postgres connection", zap.Error(err))
		}
	}()

	logs.LogError(ctx, "server fatal error", a.server.Start("0.0.0.0:8080"))
}

func initMiddlewares(server *echo.Echo, logger *zap.Logger) {
	server.Use(middleware.Recover())
	server.Use(middleware.CORSWithConfig(middleware.CORSConfig{
		AllowOrigins: []string{"*"},
		AllowMethods: []string{http.MethodGet, http.MethodPost, http.MethodPut, http.MethodDelete},
		AllowHeaders: []string{echo.HeaderOrigin, echo.HeaderContentType, echo.HeaderAccept},
	}))
	server.Use(loggerMiddleware(logger))
}

func loggerMiddleware(logger *zap.Logger) echo.MiddlewareFunc {
	return func(next echo.HandlerFunc) echo.HandlerFunc {
		return func(c *echo.Context) error {
			requestID := uuid.NewString()

			ctxLogger := logger.With(
				zap.String("requestId", requestID),
				zap.String("remoteIp", c.RealIP()),
				zap.String("path", c.Path()),
			)

			ctx := context.WithValue(c.Request().Context(), "logger", ctxLogger)
			c.SetRequest(c.Request().WithContext(ctx))

			return next(c)
		}
	}

}
