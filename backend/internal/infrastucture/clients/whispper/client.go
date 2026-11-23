package whispper

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"

	"github.com/carlosEA28/explicaAI/internal/infrastucture/clients"
)

const basePath = "/v1/audio/transcriptions"

type Client struct {
	HttpClient  *clients.BaseHttp
	ApiKey      string
	ServiceName string
	Model       string
}

type Response struct {
	Text string `json:"text,omitempty"`
}

func NewClient(serviceName, url, apiKey, model string, timeout int64) *Client {
	return &Client{
		HttpClient:  clients.NewBaseHttp(url, timeout),
		ApiKey:      apiKey,
		ServiceName: serviceName,
		Model:       model,
	}
}

func (c *Client) Transcribe(ctx context.Context, audio []byte) (*string, error) {
	body := &bytes.Buffer{}
	writer := multipart.NewWriter(body)

	part, err := writer.CreateFormFile("file", "audio.mp3")

	if err != nil {
		return nil, fmt.Errorf("error on whisper request: %w", err)
	}

	_, err = io.Copy(part, bytes.NewReader(audio))
	if err != nil {
		return nil, fmt.Errorf("error on whisper request: %w", err)
	}

	_ = writer.WriteField("model", c.Model)

	err = writer.Close()

	if err != nil {
		return nil, fmt.Errorf("error on whisper request: %w", err)
	}

	req := c.HttpClient.Client.SetContext(ctx).SetHeader("Authorization", "Bearer "+c.ApiKey).SetHeader("Content-Type", writer.FormDataContentType()).SetBody(body.Bytes())

	res, err := req.Post(basePath)
	if err != nil {
		return nil, fmt.Errorf("error on whisper request: %w", err)
	}

	if res.StatusCode() != http.StatusOK {
		return nil, fmt.Errorf("error on whisper request: status code: %d", res.StatusCode())
	}

	var response Response
	if err := json.Unmarshal(res.Bytes(), &response); err != nil {
		return nil, fmt.Errorf("error on whisper request: %w", err)
	}

	if response.Text == "" {
		return nil, fmt.Errorf("error on whisper request: empty response")
	}

	return &response.Text, nil
}
