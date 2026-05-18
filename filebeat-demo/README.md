# Filebeat Demo：将 Nginx 日志发送到 Kafka、Elasticsearch 和 Kibana

## 目录

- [1. 目录结构](#1-目录结构)
- [2. 启动步骤](#2-启动步骤)
- [3. 如何在 Elasticsearch 中查看数据](#3-如何在-elasticsearch-中查看数据)
- [4. 如何在 Kibana 中查看](#4-如何在-kibana-中查看)
- [5. 容器里能否直接写宿主机路径](#5-容器里能否直接写宿主机路径)
- [5.1 配置示例（Windows）](#51-配置示例windows)
- [5.2 Linux/macOS 示例](#52-linuxmacos-示例)

## 1. 目录结构

- `filebeat.yml`：Filebeat 配置，读取本地 `access.log`，并将日志作为 JSON 发送到 Kafka 的 `nginx-access-log` 主题。
- `logstash.conf`：Logstash 管道配置，从 Kafka 消费 `nginx-access-log`，写入 Elasticsearch。
- `docker-compose.yml`：包含 `zookeeper`、`kafka`、`elasticsearch`、`logstash`、`kibana` 和 `filebeat` 六个服务。

## 2. 启动步骤

在项目根目录执行：

```bash
cd filebeat-demo
```

准备一行示例 Nginx 日志（如果还没有 `access.log` 文件）：

```bash
echo '127.0.0.1 - - [31/Mar/2026:12:00:00 +0000] "GET /index.html HTTP/1.1" 200 123 "-" "curl/8.0.0"' >> access.log
```

启动所有服务：

```bash
docker compose up
```

这时整条链路是：

```text
access.log (本地) → Filebeat → Kafka (nginx-access-log) → Logstash → Elasticsearch → Kibana
```

- Filebeat 会从 `/var/log/nginx/access.log`（映射自当前目录的 `access.log`）读取日志
- 按行采集，并序列化为 JSON，发送到 Kafka 的 `nginx-access-log` 主题
- Logstash 从 Kafka 消费该 topic，将数据写入 Elasticsearch 索引 `nginx-access-YYYY.MM.dd`
- Kibana 连接 Elasticsearch，用于可视化查询与仪表盘展示

## 3. 如何在 Elasticsearch 中查看数据

确认 Elasticsearch 已启动后，可以在宿主机上执行：

```bash
curl http://localhost:9200/_cat/indices?v
```

如果链路正常，你会看到类似：

```text
green open nginx-access-2026.03.31 ...
```

也可以直接查询几条数据：

```bash
curl http://localhost:9200/nginx-access-*/_search?pretty
```

返回结果中会包含从 `access.log` 经过 Filebeat + Kafka + Logstash 写入到 Elasticsearch 的日志文档。

## 4. 如何在 Kibana 中查看

Kibana 暴露在宿主机的 `5601` 端口，访问：

```text
http://localhost:5601
```

进入后创建 Data View，索引模式填：

```text
nginx-access-*
```

创建后即可在 Discover 中查看日志，或创建可视化图表和 Dashboard。

## 5. 容器里能否直接写宿主机路径

不能直接在 `filebeat.yml` 里写宿主机路径（例如 `E:/logs/nginx/access.log`）。

在容器模式下要分两步：

1. 在 `docker-compose.yml` 里把宿主机目录挂载到容器路径
2. 在 `filebeat.yml` 的 `paths` 里写容器内路径

### 5.1 配置示例（Windows）

假设宿主机日志在：`E:/logs/nginx/access.log`

`docker-compose.yml`（`filebeat` 服务）改为：

```yaml
filebeat:
  image: docker.elastic.co/beats/filebeat:8.13.0
  user: root
  volumes:
    - ./filebeat.yml:/usr/share/filebeat/filebeat.yml
    - E:/logs/nginx:/host-logs/nginx
  command: ["filebeat", "-e", "-strict.perms=false"]
  depends_on:
    - kafka
```

`filebeat.yml` 改为：

```yaml
filebeat.inputs:
  - type: log
    enabled: true
    paths:
      - /host-logs/nginx/access.log
```

### 5.2 Linux/macOS 示例

如果宿主机目录是 `/data/logs/nginx`，则挂载可写为：

```yaml
- /data/logs/nginx:/host-logs/nginx
```

`filebeat.yml` 仍然写容器内路径：

```yaml
- /host-logs/nginx/access.log
```

结论：`paths` 始终写“容器看到的路径”，不是宿主机原始路径。

