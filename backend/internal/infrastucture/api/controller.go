package api

import (
	"bytes"
	"context"
	"database/sql"
	"io"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/carlosEA28/explicaAI/internal/application"
	infrastructureErrors "github.com/carlosEA28/explicaAI/internal/infrastucture/errors"
	"github.com/carlosEA28/explicaAI/internal/infrastucture/logs"
	"github.com/google/uuid"
	"github.com/labstack/echo/v5"
)

type ExplicaServer struct {
	db *sql.DB
}

func NewExplicaServer(db *sql.DB) *ExplicaServer {
	return &ExplicaServer{db: db}
}

func (api *ExplicaServer) Register(server *echo.Echo) {
	server.POST("/upload", api.Upload)
	server.GET("/summaries", api.GetSummaries)
	server.GET("/summaries/:id", api.GetSummaryById)
	server.DELETE("/summaries/:id", api.DeleteSummaryById)
}

func (api *ExplicaServer) DeleteSummaryById(ctx *echo.Context) error {
	id := ctx.Param("id")

	if _, err := uuid.Parse(id); err != nil {
		return infrastructureErrors.Handle(ctx, application.ExternalIDIsInvalid)
	}

	// TODO: delete summary by id

	return ctx.NoContent(http.StatusNoContent)
}

func (api *ExplicaServer) GetSummaryById(ctx *echo.Context) error {
	id := ctx.Param("id")

	parsedId, err := uuid.Parse(id)
	if err != nil {
		return infrastructureErrors.Handle(ctx, application.ExternalIDIsInvalid)
	}

	// TODO: get summary by id

	return ctx.JSON(http.StatusOK, parsedId)
}

func (api *ExplicaServer) GetSummaries(ctx *echo.Context) error {

	return ctx.JSON(http.StatusOK, nil)
}

func (api *ExplicaServer) Upload(ctx *echo.Context) error {
	_, err := api.getFileFromRequest(ctx.Request().Context(), ctx)
	if err != nil {
		return infrastructureErrors.Handle(ctx, err)
	}

	// TODO: init flow

	return ctx.JSON(http.StatusCreated, nil)
}

func (api *ExplicaServer) getFileFromRequest(ctx context.Context, c *echo.Context) ([]byte, error) {
	file, err := c.FormFile("file")
	if err != nil {
		logs.LogWarn(ctx, "missing file in request")
		return nil, application.MissingFile
	}

	allowedExtensions := map[string]bool{
		".mp3":  true,
		".mp4":  true,
		".mpeg": true,
		".mpga": true,
		".wav":  true,
		".m4a":  true,
		".webm": true,
	}

	// filepath.Ext(file.Filename) esse file path nativo do go, esse metodo(.Ext) pega a extensao do arquivo
	fileExistension := strings.ToLower(filepath.Ext(file.Filename))

	if !allowedExtensions[fileExistension] {
		return nil, application.InvalidFile
	}

	src, err := file.Open()

	if err != nil {
		logs.LogError(ctx, "error opening file", err)
		return nil, application.FailedReadFile
	}
	defer src.Close()

	// io.Copy copia o conteudo do arquivo para o buffer para ser retornado
	var buf bytes.Buffer
	if _, err := io.Copy(&buf, src); err != nil {
		logs.LogError(ctx, "failed to read file", err)
		return nil, application.FailedReadFile
	}

	return buf.Bytes(), nil
}
