package db

import (
	"context"
	"database/sql"
	"errors"
	"sync"
	"time"

	"github.com/carlosEA28/explicaAI/internal/application"
	"github.com/carlosEA28/explicaAI/internal/gateway/repository"
	"github.com/google/uuid"
	_ "github.com/lib/pq"
	"github.com/pressly/goose/v3"
)

type Summary struct {
	database     *sql.DB
	migrateOnce  sync.Once
	migrationErr error
}

func NewSummaryWithDB(database *sql.DB) *Summary {
	return &Summary{database: database}
}

func NewSummary(databaseUrl string) *Summary {
	db, err := sql.Open("postgres", databaseUrl)

	return &Summary{
		database:     db,
		migrationErr: err,
	}
}

func (s *Summary) ensureMigrations(ctx context.Context) error {
	if s.migrationErr != nil {
		return s.migrationErr
	}

	if s.database == nil {
		return errors.New("database connection is nil")
	}

	s.migrateOnce.Do(func() {
		if err := s.database.PingContext(ctx); err != nil {
			s.migrationErr = err
			return
		}

		if err := goose.SetDialect("postgres"); err != nil {
			s.migrationErr = err
			return
		}

		s.migrationErr = goose.UpContext(ctx, s.database, "migrations")
	})

	return s.migrationErr
}

func (s *Summary) CreateSummary(ctx context.Context, status repository.Status) (*repository.SummaryCreateOutput, error) {
	if err := s.ensureMigrations(ctx); err != nil {
		return nil, err
	}

	externalId := uuid.New()
	now := time.Now()

	query := `
		insert into summaries (external_id, created_at, updated_at, status, progress)
		values ($1, $2, $3, $4, $5)
		returning external_id, created_at, status, progress;
	`

	var output repository.SummaryCreateOutput

	err := s.database.QueryRowContext(ctx, query, externalId, now, now,
		repository.StatusToString[status].Status, repository.StatusToString[status].Percentage).
		Scan(&output.ExternalID, &output.CreatedAt, &output.Status, &output.Progress)

	if err != nil {
		return nil, err
	}

	return &output, nil
}

func (s *Summary) UpdateSummaryTranscribed(ctx context.Context, input repository.SummaryUpdateTranscribedInput) error {
	if err := s.ensureMigrations(ctx); err != nil {
		return err
	}

	now := time.Now()

	query := `update summaries set progress = $2, status = $3, updated_at = $4 where external_id = $1;`

	command, err := s.database.ExecContext(
		ctx,
		query,
		input.ExternalID,
		repository.StatusToString[input.Status].Percentage,
		repository.StatusToString[input.Status].Status,
		now,
	)

	if err != nil {
		return err
	}

	rowsAffected, err := command.RowsAffected()
	if err != nil {
		return err
	}

	if rowsAffected == 0 {
		return errors.New("register not found")
	}

	return nil
}

func (s *Summary) UpdateSummarySummarized(ctx context.Context, input repository.SummaryUpdateSummarizedInput) error {
	if err := s.ensureMigrations(ctx); err != nil {
		return err
	}

	now := time.Now()

	query := `update summaries set progress = $2, status = $3, updated_at = $4, title = $5, description = $6, brief_resume = $7, medium_resume = $8, fulltext = $9 where external_id = $1;`

	command, err := s.database.ExecContext(
		ctx,
		query,
		input.ExternalID,
		repository.StatusToString[input.Status].Percentage,
		repository.StatusToString[input.Status].Status,
		now,
		input.Title,
		input.Description,
		input.BriefResume,
		input.MediumResume,
		input.FullText,
	)

	if err != nil {
		return err
	}

	rowsAffected, err := command.RowsAffected()
	if err != nil {
		return err
	}

	if rowsAffected == 0 {
		return errors.New("register not found")
	}

	return nil
}

func (s *Summary) GetSummaries(ctx context.Context) ([]repository.SummaryOutput, error) {
	if err := s.ensureMigrations(ctx); err != nil {
		return nil, err
	}

	var summaries []repository.SummaryOutput

	query := `
			select 
				s.external_id,
				s.created_at,
				s.updated_at,
				s.status,
				s.title,
				s.description,
				s.brief_resume,
				s.medium_resume,
				s.fulltext,
				s.progress
			from summaries s
			order by s.updated_at desc;
	`

	rows, err := s.database.QueryContext(ctx, query)

	if err != nil {
		return nil, err
	}
	defer rows.Close()

	for rows.Next() {
		var summary repository.SummaryOutput

		err = rows.Scan(
			&summary.ExternalID,
			&summary.CreatedAt,
			&summary.UpdatedAt,
			&summary.Status,
			&summary.Title,
			&summary.Description,
			&summary.BriefResume,
			&summary.MediumResume,
			&summary.FullText,
			&summary.Progress,
		)
		if err != nil {
			return nil, err
		}

		summaries = append(summaries, summary)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return summaries, nil
}

func (s *Summary) GetSummaryByExternalID(ctx context.Context, externalID uuid.UUID) (*repository.SummaryOutput, error) {
	if err := s.ensureMigrations(ctx); err != nil {
		return nil, err
	}

	var summary repository.SummaryOutput

	query := `
		select
			s.external_id,
				s.created_at,
				s.updated_at,
				s.status,
				s.title,
				s.description,
				s.brief_resume,
				s.medium_resume,
				s.fulltext,
				s.progress
			from summaries s
			where s.external_id = $1;
	`

	row := s.database.QueryRowContext(ctx, query, externalID)

	err := row.Scan(
		&summary.ExternalID,
		&summary.CreatedAt,
		&summary.UpdatedAt,
		&summary.Status,
		&summary.Title,
		&summary.Description,
		&summary.BriefResume,
		&summary.MediumResume,
		&summary.FullText,
		&summary.Progress,
	)

	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, application.SummaryNotFound
		}
		return nil, err
	}

	return &summary, nil
}

func (s *Summary) DeleteSummaryByExternalID(ctx context.Context, externalID uuid.UUID) error {
	if err := s.ensureMigrations(ctx); err != nil {
		return err
	}

	query := `
		delete from summaries
		where external_id = $1
	`

	row, err := s.database.ExecContext(ctx, query, externalID)

	if err != nil {
		return err
	}

	rowsAffected, err := row.RowsAffected()
	if err != nil {
		return err
	}

	if rowsAffected == 0 {
		return application.SummaryNotFound
	}

	return nil
}
