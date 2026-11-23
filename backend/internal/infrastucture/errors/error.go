package errors

import (
	stdErrors "errors"

	"github.com/carlosEA28/explicaAI/internal/application"

	"github.com/labstack/echo/v5"
)

func Handle(c *echo.Context, err error) error {
	_ = c

	if err == nil {
		return nil
	}

	switch {
	case stdErrors.Is(err, application.MissingFile),
		stdErrors.Is(err, application.InvalidFile),
		stdErrors.Is(err, application.ExternalIDIsInvalid),
		stdErrors.Is(err, application.FailedReadFile):
		return echo.ErrBadRequest
	case stdErrors.Is(err, application.SummaryNotFound):
		return echo.ErrNotFound
	default:
		return echo.ErrInternalServerError
	}
}
