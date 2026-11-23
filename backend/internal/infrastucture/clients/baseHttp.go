package clients

import (
	"time"

	"resty.dev/v3"
)

type BaseHttp struct {
	Client *resty.Request
}

func NewBaseHttp(URL string, timeout int64) *BaseHttp {
	httpClient := resty.New().SetBaseURL(URL).SetTimeout(time.Duration(timeout) * time.Millisecond).R()
	return &BaseHttp{Client: httpClient}
}
