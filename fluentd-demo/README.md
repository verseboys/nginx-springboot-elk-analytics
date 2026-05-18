# Fluentd Demo：将 Nginx 日志发送到 Kafka、Elasticsearch 和 Kibana

## 1. 目录结构

- `fluentd.conf`：Fluentd 配置，读取本地 `access.log`，解析为 nginx 结构化日志，并发送到 Kafka `nginx-access-log` 主题。
- `logstash.conf`：Logstash 管道配置，从 Kafka 消费 `nginx-access-log`，写入 Elasticsearch。
- `docker-compose.yml`：包含 `zookeeper`、`kafka`、`elasticsearch`、`logstash`、`kibana` 和 `fluentd` 六个服务。

## 2. 启动步骤

在项目根目录执行：

```bash
cd fluentd-demo
```

准备一行示例 Nginx 日志（如果还没有 `access.log` 文件）：

```bash
echo '127.0.0.1 - - [31/Mar/2026:12:00:00 +0000] "GET /index.html HTTP/1.1" 200 123 "-" "curl/8.0.0"' >> access.log
```

启动所有服务：

```bash
docker compose up
```

# 这时整条链路是：

```text
access.log (本地) → Fluentd → Kafka (nginx-access-log) → Logstash → Elasticsearch → Kibana
```

- Fluentd 会 tail `/var/log/nginx/access.log`（映射自当前目录的 `access.log`）
- 解析为结构化 JSON，发送到 Kafka 的 `nginx-access-log` 主题
- Logstash 从 Kafka 消费该 topic，将数据写入 Elasticsearch 索引 `nginx-access-YYYY.MM.dd`
- Kibana 连接 Elasticsearch，用于可视化查询与仪表盘展示

## 3. 如何在 Elasticsearch 中查看数据

Fluentd demo 中的 Elasticsearch 暴露在宿主机的 `9201` 端口。

确认 Elasticsearch 已启动后，可以在宿主机上执行：

```bash
curl http://localhost:9201/_cat/indices?v
```

如果链路正常，你会看到类似：

```text
green open nginx-access-2026.03.31 ...
```

也可以直接查询几条数据：

```bash
curl http://localhost:9201/nginx-access-*/_search?pretty
```

返回结果中会包含从 `access.log` 经过 Fluentd + Kafka + Logstash 写入到 Elasticsearch 的日志文档。

## 4. 如何在 Kibana 中查看

Fluentd demo 中的 Kibana 暴露在宿主机的 `5602` 端口，访问：

```text
http://localhost:5602
```

进入后创建 Data View，索引模式填：

```text
nginx-access-*
```

创建后即可在 Discover 中查看日志，或创建可视化图表和 Dashboard。

