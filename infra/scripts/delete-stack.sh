#!/usr/bin/env sh

set -e

export PORTAINER_API_URL="https://portainer.doe25.swarm.chas-lab.dev/api"
export PORTAINER_TOKEN=$(curl -X POST "${PORTAINER_API_URL}/auth" --json '{"Username": "SaJa", "Password": "'"${PORTAINER_PASSWORD}"'"}' | jq -r '.jwt')

export ENDPOINT_ID=$(curl "${PORTAINER_API_URL}/endpoints" -H "Authorization: Bearer ${PORTAINER_TOKEN}" | jq -r '.[] | select(.Name == "local-swarm") | .Id')
echo "Targeting endpoint with Id ${ENDPOINT_ID}"

export STACK_NAME="${CI_PROJECT_NAMESPACE_SLUG}-${CI_PROJECT_NAME}-${CI_COMMIT_REF_SLUG}"

export STACK_ID=$(curl "${PORTAINER_API_URL}/stacks" -H "Authorization: Bearer ${PORTAINER_TOKEN}" | jq -r --arg name "$STACK_NAME" --argjson endpoint "$ENDPOINT_ID" '.[] | select(.Name == $name and .EndpointId == $endpoint) | .Id')

echo "About to delete a stack named \"$STACK_NAME\" with id $STACK_ID"

curl -X DELETE "${PORTAINER_API_URL}/stacks/${STACK_ID}?endpointId=${ENDPOINT_ID}" -H "Authorization: Bearer ${PORTAINER_TOKEN}"
