#!/bin/bash
# AI Skills Installer
# Usage: curl -sL https://raw.githubusercontent.com/dongweiq/ai-skills/main/install.sh | bash -s <skill-name>

set -e

REPO="dongweiq/ai-skills"
BRANCH="main"
SKILL_NAME="${1:-}"
TARGET_DIR="${2:-.ai-skills}"

if [ -z "$SKILL_NAME" ]; then
    echo "AI Skills Installer"
    echo ""
    echo "Usage: $0 <skill-name> [target-dir]"
    echo ""
    echo "Available skills:"
    echo "  - invoice-summary    发票汇总工具"
    echo ""
    echo "Examples:"
    echo "  $0 invoice-summary              # Install to .ai-skills/"
    echo "  $0 invoice-summary ./my-skills  # Install to ./my-skills/"
    exit 1
fi

echo "📦 Installing skill: $SKILL_NAME"
echo "📁 Target directory: $TARGET_DIR/skills/$SKILL_NAME"

# Create target directory
mkdir -p "$TARGET_DIR/skills"

# Download skill files
SKILL_URL="https://api.github.com/repos/$REPO/contents/skills/$SKILL_NAME?ref=$BRANCH"

# Check if skill exists
if ! curl -sf "$SKILL_URL" > /dev/null; then
    echo "❌ Skill '$SKILL_NAME' not found"
    exit 1
fi

# Clone only the skill directory using sparse checkout
TMP_DIR=$(mktemp -d)
cd "$TMP_DIR"
git init -q
git remote add origin "https://github.com/$REPO.git"
git config core.sparseCheckout true
echo "skills/$SKILL_NAME/*" >> .git/info/sparse-checkout
git pull -q origin $BRANCH

# Move to target
cp -r "skills/$SKILL_NAME" "$OLDPWD/$TARGET_DIR/skills/"
cd "$OLDPWD"
rm -rf "$TMP_DIR"

echo ""
echo "✅ Installed successfully!"
echo ""
echo "📖 Read the skill documentation:"
echo "   cat $TARGET_DIR/skills/$SKILL_NAME/SKILL.md"
echo ""

# Check for requirements.txt
if [ -f "$TARGET_DIR/skills/$SKILL_NAME/requirements.txt" ]; then
    echo "📦 Install Python dependencies:"
    echo "   pip install -r $TARGET_DIR/skills/$SKILL_NAME/requirements.txt"
    echo ""
fi
