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
	"github.com/carlosEA28/explicaAI/internal/gateway/repository"
	"github.com/carlosEA28/explicaAI/internal/infrastucture/db"
	infrastructureErrors "github.com/carlosEA28/explicaAI/internal/infrastucture/errors"
	"github.com/carlosEA28/explicaAI/internal/infrastucture/logs"
	"github.com/google/uuid"
	"github.com/labstack/echo/v5"
)

type ExplicaServer struct {
	repository *db.Summary
}

func NewExplicaServer(database *sql.DB) *ExplicaServer {
	return &ExplicaServer{repository: db.NewSummaryWithDB(database)}
}

type summaryResponse struct {
	ID          string      `json:"id"`
	CreatedAt   interface{} `json:"createdAt"`
	Status      string      `json:"status"`
	Title       string      `json:"title"`
	Description string      `json:"description"`
	Brief       string      `json:"brief"`
	Medium      string      `json:"medium"`
	FullText    string      `json:"fullText"`
	Progress    int32       `json:"progress"`
}

func summaryJSON(s repository.SummaryOutput) summaryResponse {
	return summaryResponse{s.ExternalID.String(), s.CreatedAt, s.Status, s.Title.String, s.Description.String, s.BriefResume.String, s.MediumResume.String, s.FullText.String, s.Progress.Int32}
}

func (api *ExplicaServer) Register(server *echo.Echo) {
	server.GET("/health", api.Health)
	server.POST("/upload", api.Upload)
	server.GET("/summaries", api.GetSummaries)
	server.GET("/summaries/:id", api.GetSummaryById)
	server.DELETE("/summaries/:id", api.DeleteSummaryById)
}

func (api *ExplicaServer) Health(ctx *echo.Context) error {
	return ctx.NoContent(http.StatusOK)
}

func (api *ExplicaServer) DeleteSummaryById(ctx *echo.Context) error {
	id := ctx.Param("id")

	parsedID, err := uuid.Parse(id)
	if err != nil {
		return infrastructureErrors.Handle(ctx, application.ExternalIDIsInvalid)
	}

	if err := api.repository.DeleteSummaryByExternalID(ctx.Request().Context(), parsedID); err != nil {
		return infrastructureErrors.Handle(ctx, err)
	}

	return ctx.NoContent(http.StatusNoContent)
}

func (api *ExplicaServer) GetSummaryById(ctx *echo.Context) error {
	id := ctx.Param("id")

	parsedId, err := uuid.Parse(id)
	if err != nil {
		return infrastructureErrors.Handle(ctx, application.ExternalIDIsInvalid)
	}

	summary, err := api.repository.GetSummaryByExternalID(ctx.Request().Context(), parsedId)
	if err != nil {
		return infrastructureErrors.Handle(ctx, err)
	}
	return ctx.JSON(http.StatusOK, summaryJSON(*summary))
}

func (api *ExplicaServer) GetSummaries(ctx *echo.Context) error {

	items, err := api.repository.GetSummaries(ctx.Request().Context())
	if err != nil {
		return infrastructureErrors.Handle(ctx, err)
	}
	result := make([]summaryResponse, 0, len(items))
	for _, item := range items {
		result = append(result, summaryJSON(item))
	}
	return ctx.JSON(http.StatusOK, result)
}

func (api *ExplicaServer) Upload(ctx *echo.Context) error {
	_, err := api.getFileFromRequest(ctx.Request().Context(), ctx)
	if err != nil {
		return infrastructureErrors.Handle(ctx, err)
	}

	return ctx.JSON(http.StatusNotImplemented, map[string]string{"message": "O processamento de áudio ainda não está disponível."})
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
