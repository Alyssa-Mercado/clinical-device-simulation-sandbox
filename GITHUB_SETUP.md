# GitHub Repository Setup Guide

This guide will help you push your Clinical Device Simulation Sandbox project to GitHub.

## 📋 Prerequisites

- Git installed on your computer
- GitHub account created
- Project files ready (already done!)

## 🚀 Step-by-Step Setup

### 1. Create a New Repository on GitHub

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the repository details:
   - **Repository name**: `clinical-device-simulation-sandbox` (or your preferred name)
   - **Description**: "Interactive educational platform for medical device learning with simulations, clinical guidelines, and certification prep"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### 2. Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/clinical-device-simulation-sandbox.git

# Verify the remote was added
git remote -v

# Push your code to GitHub
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### 3. Verify Your Upload

1. Refresh your GitHub repository page
2. You should see all your files uploaded
3. The README.md will be displayed on the main page

## 🔐 Using SSH Instead of HTTPS (Optional but Recommended)

### Setup SSH Key

1. **Generate SSH key** (if you don't have one):
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. **Add SSH key to ssh-agent**:
   ```bash
   eval "$(ssh-agent -s)"
   ssh-add ~/.ssh/id_ed25519
   ```

3. **Copy your public key**:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```

4. **Add to GitHub**:
   - Go to GitHub Settings → SSH and GPG keys
   - Click "New SSH key"
   - Paste your public key
   - Click "Add SSH key"

5. **Update remote URL**:
   ```bash
   git remote set-url origin git@github.com:YOUR_USERNAME/clinical-device-simulation-sandbox.git
   ```

## 📝 Making Future Updates

After making changes to your code:

```bash
# Check what files changed
git status

# Add all changed files
git add .

# Or add specific files
git add path/to/file.js

# Commit with a descriptive message
git commit -m "Description of changes"

# Push to GitHub
git push
```

## 🌿 Working with Branches

### Create a New Branch
```bash
git checkout -b feature/new-feature-name
```

### Switch Between Branches
```bash
git checkout main
git checkout feature/new-feature-name
```

### Push Branch to GitHub
```bash
git push -u origin feature/new-feature-name
```

### Merge Branch to Main
```bash
git checkout main
git merge feature/new-feature-name
git push
```

## 🏷️ Creating Releases

1. Go to your repository on GitHub
2. Click "Releases" → "Create a new release"
3. Create a new tag (e.g., `v1.0.0`)
4. Add release title and description
5. Click "Publish release"

## 📊 Setting Up GitHub Pages (Optional)

To host your project on GitHub Pages:

1. Go to repository Settings
2. Scroll to "Pages" section
3. Under "Source", select "main" branch
4. Select "/root" or "/docs" folder
5. Click "Save"
6. Your site will be available at: `https://YOUR_USERNAME.github.io/clinical-device-simulation-sandbox/`

**Note**: You may need to update the base path in `vite.config.js`:

```javascript
export default {
  base: '/clinical-device-simulation-sandbox/',
  // ... rest of config
}
```

## 🔧 Useful Git Commands

### View Commit History
```bash
git log
git log --oneline
```

### Undo Changes
```bash
# Discard changes in working directory
git checkout -- filename

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

### Update from GitHub
```bash
git pull origin main
```

### Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/clinical-device-simulation-sandbox.git
```

## 🎯 Repository Settings Recommendations

### 1. Add Topics
Add relevant topics to help others discover your project:
- medical-education
- healthcare
- simulation
- javascript
- vite
- educational-technology

### 2. Enable Issues
- Go to Settings → Features
- Check "Issues"
- This allows users to report bugs and request features

### 3. Add Branch Protection (Optional)
- Go to Settings → Branches
- Add rule for "main" branch
- Require pull request reviews before merging

### 4. Add Description and Website
- Edit repository details at the top
- Add description
- Add website URL (if deployed)

## 📱 GitHub Mobile App

Download the GitHub mobile app to:
- Review pull requests
- Respond to issues
- Check notifications
- View code on the go

## 🤝 Collaborating with Others

### Add Collaborators
1. Go to Settings → Collaborators
2. Click "Add people"
3. Enter their GitHub username
4. They'll receive an invitation

### Review Pull Requests
1. Go to "Pull requests" tab
2. Click on a PR to review
3. Add comments or approve
4. Merge when ready

## 🔍 Troubleshooting

### Authentication Failed
- Check your username and password
- Use a Personal Access Token instead of password
- Or set up SSH authentication

### Push Rejected
```bash
# Pull latest changes first
git pull origin main --rebase
git push
```

### Merge Conflicts
```bash
# Pull latest changes
git pull origin main

# Resolve conflicts in your editor
# Then:
git add .
git commit -m "Resolve merge conflicts"
git push
```

## 📚 Additional Resources

- [GitHub Docs](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Learning Lab](https://lab.github.com)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

## ✅ Checklist

- [ ] Created GitHub repository
- [ ] Connected local repository to GitHub
- [ ] Pushed code to GitHub
- [ ] Verified files are uploaded
- [ ] Added repository description
- [ ] Added topics/tags
- [ ] Enabled issues
- [ ] (Optional) Set up GitHub Pages
- [ ] (Optional) Added collaborators
- [ ] (Optional) Created first release

---

**Congratulations! Your project is now on GitHub! 🎉**

Share your repository URL with others:
`https://github.com/YOUR_USERNAME/clinical-device-simulation-sandbox`