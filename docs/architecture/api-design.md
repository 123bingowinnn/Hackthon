# API 设计文档

## API 命名规范

- 使用语义清晰的资源名。
- 路径使用小写字母和连字符。
- 同一资源的接口保持一致的路径结构。
- 避免在路径中使用不明确的缩写。

示例占位：

```text
GET /api/example-resources
POST /api/example-resources
GET /api/example-resources/{id}
PATCH /api/example-resources/{id}
DELETE /api/example-resources/{id}
```

## 请求格式

请在此定义统一请求格式、认证方式、分页参数和过滤参数。

```json
{
  "data": {
    "field": "value"
  }
}
```

## 响应格式

建议成功响应保持统一结构。

```json
{
  "success": true,
  "data": {},
  "message": "OK"
}
```

建议失败响应保持统一结构。

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "错误说明"
  }
}
```

## 错误码规范

| 错误码 | HTTP 状态码 | 说明 | 处理建议 |
| --- | --- | --- | --- |
| VALIDATION_ERROR | 400 | 请求参数不合法 | 检查请求参数 |
| UNAUTHORIZED | 401 | 未认证或认证失效 | 重新登录或刷新凭证 |
| FORBIDDEN | 403 | 无权限访问 | 检查权限配置 |
| NOT_FOUND | 404 | 资源不存在 | 检查资源 ID |
| INTERNAL_ERROR | 500 | 服务内部错误 | 查看服务日志 |

## 接口示例占位

### 获取示例资源列表

```text
GET /api/example-resources
```

请求参数：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| page | number | 否 | 页码 |
| pageSize | number | 否 | 每页数量 |

响应示例：

```json
{
  "success": true,
  "data": {
    "items": [],
    "total": 0
  },
  "message": "OK"
}
```
