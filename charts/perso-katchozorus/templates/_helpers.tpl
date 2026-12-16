{{- define "katchozorus.name" -}}
{{- default .Chart.Name .Values.nameOverride | trunc 63 | trimSuffix "-" }}
{{- end }}

{{- define "katchozorus.fullname" -}}
{{- if .Values.fullnameOverride }}
{{- .Values.fullnameOverride | trunc 63 | trimSuffix "-" }}
{{- else }}
{{- $name := default .Chart.Name .Values.nameOverride }}
{{- if contains $name .Release.Name }}
{{- .Release.Name | trunc 63 | trimSuffix "-" }}
{{- else }}
{{- printf "%s-%s" .Release.Name $name | trunc 63 | trimSuffix "-" }}
{{- end }}
{{- end }}
{{- end }}

{{- define "katchozorus.selectorLabels" -}}
app.kubernetes.io/name: {{ include "katchozorus.name" . }}
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}

{{- define "katchozorus.labels" -}}
helm.sh/chart: {{ printf "%s-%s" .Chart.Name .Chart.Version | replace "+" "_" }}
{{ include "katchozorus.selectorLabels" . }}
app.kubernetes.io/version: {{ .Values.image.tag | default .Chart.AppVersion | quote }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
{{- end }}

{{- define "katchozorus.image" -}}
{{- printf "%s:%s" .Values.image.repository (.Values.image.tag | default .Chart.AppVersion) }}
{{- end }}

{{- define "katchozorus.serviceAccountName" -}}
{{- if .Values.serviceAccount.create }}
{{- default (include "katchozorus.fullname" .) .Values.serviceAccount.name }}
{{- else }}
{{- default "default" .Values.serviceAccount.name }}
{{- end }}
{{- end }}

{{- define "katchozorus.secretName" -}}
{{- if .Values.secrets.existingSecret }}
{{- .Values.secrets.existingSecret }}
{{- else }}
{{- include "katchozorus.fullname" . }}
{{- end }}
{{- end }}

{{- define "katchozorus.cnpgCluster" -}}
{{- printf "%s-db" (include "katchozorus.fullname" .) | trunc 50 | trimSuffix "-" }}
{{- end }}

{{/* Where DATABASE_URL comes from: CNPG's app secret, a named secret, or the chart's own. */}}
{{- define "katchozorus.databaseUrl" -}}
- name: DATABASE_URL
  valueFrom:
    secretKeyRef:
{{- if .Values.database.cnpg.enabled }}
      name: {{ include "katchozorus.cnpgCluster" . }}-app
      key: uri
{{- else if .Values.database.external.existingSecret }}
      name: {{ .Values.database.external.existingSecret }}
      key: {{ .Values.database.external.existingSecretKey }}
{{- else if .Values.database.external.url }}
      name: {{ include "katchozorus.fullname" . }}-database
      key: DATABASE_URL
{{- else }}
{{- fail "Set database.cnpg.enabled, or give database.external.url or database.external.existingSecret" }}
{{- end }}
{{- end }}

{{- define "katchozorus.containerSecurityContext" -}}
allowPrivilegeEscalation: false
readOnlyRootFilesystem: true
capabilities:
  drop: ["ALL"]
{{- end }}
