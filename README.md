# nginx-springboot-elk-analytics-dev

An end-to-end observability demo repository for web traffic analytics.

- Nginx access logs collection
- Log shipping with Filebeat / Fluentd
- Streaming through Kafka
- Indexing into Elasticsearch (via Logstash)
- Visualization with Kibana
- Metrics API service with Spring Boot (`spring-es`)

> For a Chinese summary, see [`README-zh.md`](README-zh.md).

## Repository Purpose

This repo is designed as a practical playground for:

- understanding how to measure DAU / QPS / connection metrics from gateway logs
- building a full log pipeline from ingestion to dashboard
- exposing business-ready metrics for a custom frontend via Spring APIs

## Repository Structure

- `filebeat-demo`: Filebeat -> Kafka -> Logstash -> Elasticsearch -> Kibana
- `fluentd-demo`: Fluentd -> Kafka -> Logstash -> Elasticsearch -> Kibana
- `spring-es`: Spring Boot service to query Elasticsearch aggregations
- `web-ui`: React + Vite + TypeScript frontend from `a-doc/ui/01.pen`
- `a-doc`: Chinese documentation and design assets

## Quick Start Paths

- Filebeat pipeline: `filebeat-demo/README.md`
- Fluentd pipeline: `fluentd-demo/README.md`
- Spring metrics API: `spring-es/README.md`
- Spring run guide: `spring-es/INSTALL.md`
- Frontend UI: `web-ui/README.md`

## Chinese Documentation

- Architecture and metric explanation (Chinese): [`a-doc/软件服务都使用 nginx 如何知道日活和并发.md`](a-doc/%E8%BD%AF%E4%BB%B6%E6%9C%8D%E5%8A%A1%E9%83%BD%E4%BD%BF%E7%94%A8%20nginx%20%E5%A6%82%E4%BD%95%E7%9F%A5%E9%81%93%E6%97%A5%E6%B4%BB%E5%92%8C%E5%B9%B6%E5%8F%91.md)

## Typical Data Flow

```text
Nginx access.log
  -> Filebeat or Fluentd
  -> Kafka
  -> Logstash
  -> Elasticsearch
  -> Kibana
  -> (optional) Spring metrics API for custom frontend
```

## Notes

- This repository is focused on learning and local demo usage.
- Production deployment should add security, authentication, persistence, and scaling strategies.