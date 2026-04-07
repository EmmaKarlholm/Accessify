#!/usr/bin/env sh

set -e

export PORTAINER_API_URL="https://portainer.doe25.swarm.chas-lab.dev/api"
export PORTAINER_TOKEN=$(curl -X POST "${PORTAINER_API_URL}/auth" --json '{"Username": "'"${PORTAINER_USERNAME}"'", "Password": "'"${PORTAINER_PASSWORD}"'"}' | jq -r '.jwt')

export STACK_NAME="${CI_PROJECT_NAMESPACE_SLUG}-${CI_PROJECT_NAME}-${CI_COMMIT_REF_SLUG}"
echo "About to create a stack named: $STACK_NAME"

# Endpoint ID
export ENDPOINT_ID=$(curl "${PORTAINER_API_URL}/endpoints" -H "Authorization: Bearer ${PORTAINER_TOKEN}" | jq -r '.[] | select(.Name == "local-swarm") | .Id')
echo "Targeting endpoint with Id ${ENDPOINT_ID}"

# Swarm ID
export SWARM_ID=$(curl "${PORTAINER_API_URL}/endpoints/$ENDPOINT_ID/docker/swarm" -H "Authorization: Bearer $PORTAINER_TOKEN" | jq -r '.ID')
echo "Targeting swarm cluster with ID $SWARM_ID"

# IMAGE_TAG
if [ "$CI_COMMIT_REF_NAME" = "$CI_DEFAULT_BRANCH" ]; then export IMAGE_TAG=latest; else export IMAGE_TAG=$CI_COMMIT_REF_SLUG; fi

# Create compose file with envvars substituted
envsubst <infra/docker/docker-compose.swarm.yml >deployable-compose.yml
cat deployable-compose.yml

# Create a stack if needed, otherwise update existing stack
export STACK_ID=$(curl "${PORTAINER_API_URL}/stacks" -H "Authorization: Bearer ${PORTAINER_TOKEN}" | jq -r --arg name "$STACK_NAME" --argjson endpoint "$ENDPOINT_ID" '.[] | select(.Name == $name and .EndpointId == $endpoint) | .Id')

if [ -z "$STACK_ID" ]; then
  echo "Creating a new stack ${STACK_NAME}"
  curl -X POST "${PORTAINER_API_URL}/stacks/create/swarm/file?endpointId=${ENDPOINT_ID}" \
    -H "Authorization: Bearer ${PORTAINER_TOKEN}" \
    -F "Name=$STACK_NAME" \
    -F "SwarmID=$SWARM_ID" \
    -F "file=@deployable-compose.yml" | jq
else
  echo "Re-deploying stack with ID $STACK_ID"
  export JSON_PAYLOAD=$(jq -n --rawfile compose deployable-compose.yml '{prune: true, RepullImageAndRedeploy: true, stackFileContent: $compose}')
  curl -X PUT "${PORTAINER_API_URL}/stacks/${STACK_ID}?endpointId=${ENDPOINT_ID}" \
    -H "Authorization: Bearer ${PORTAINER_TOKEN}" \
    --json "$JSON_PAYLOAD" | jq
fi
