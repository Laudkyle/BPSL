# Automatic deploys to the VPS: one-time setup

After this, every push to `main` (BPSL) or `master` (BPSL-admin-backend) is
tested on GitHub and, if the tests pass, deployed to the VPS.

How it stays safe:
- GitHub logs in as a separate `deploy` user, never as root.
- That user's SSH key can only run `/usr/local/bin/bpsl-deploy` with `site`
  or `backend`. It cannot open a shell or run anything else.
- The VPS host key is pinned, so GitHub won't talk to an impostor server.
- No new ports or webhook endpoints are opened on the VPS.

## 1. On the VPS (as root)

```bash
# 1a. Deploy user with no password and no shell login
adduser --disabled-password --gecos "" deploy

# 1b. Install the deploy script (copy deploy/vps/bpsl-deploy from this repo)
curl -fsSL https://raw.githubusercontent.com/ayboakye/BPSL/main/deploy/vps/bpsl-deploy -o /usr/local/bin/bpsl-deploy
chown root:root /usr/local/bin/bpsl-deploy && chmod 755 /usr/local/bin/bpsl-deploy
nano /usr/local/bin/bpsl-deploy   # check the folder settings at the top

# 1c. Allow the deploy user to run only that script as root
echo 'deploy ALL=(root) NOPASSWD: /usr/local/bin/bpsl-deploy *' > /etc/sudoers.d/bpsl-deploy
chmod 440 /etc/sudoers.d/bpsl-deploy && visudo -c

# 1d. Create the SSH key GitHub will use, locked to the deploy script
ssh-keygen -t ed25519 -N "" -C github-deploy -f /root/github-deploy
mkdir -p /home/deploy/.ssh
echo "command=\"sudo /usr/local/bin/bpsl-deploy \\\"\$SSH_ORIGINAL_COMMAND\\\"\",no-port-forwarding,no-agent-forwarding,no-X11-forwarding,no-pty $(cat /root/github-deploy.pub)" > /home/deploy/.ssh/authorized_keys
chown -R deploy:deploy /home/deploy/.ssh && chmod 700 /home/deploy/.ssh && chmod 600 /home/deploy/.ssh/authorized_keys

# 1e. Print what goes into GitHub (step 2), then delete the private key file
cat /root/github-deploy          # -> VPS_SSH_KEY
ssh-keyscan -p 22 localhost 2>/dev/null | sed "s/^localhost/$(curl -s ifconfig.me)/"   # -> VPS_KNOWN_HOSTS
```

After copying the private key into GitHub: `rm /root/github-deploy`

The site and backend folders must be git clones that can pull from GitHub.
If a folder was uploaded as a zip, clone it again (keep its `.env`).

## 2. In GitHub (both repositories)

Settings → Secrets and variables → Actions → New repository secret:

| Secret | Value |
|---|---|
| `VPS_HOST` | the VPS IP address |
| `VPS_PORT` | `22` (or your SSH port) |
| `VPS_SSH_KEY` | the private key printed in step 1e |
| `VPS_KNOWN_HOSTS` | the line(s) printed by `ssh-keyscan` in step 1e |

Optional: Settings → Environments → `production` → add yourself as a
required reviewer if you want to approve each deploy with one click.

## 3. Test

GitHub → Actions → "Test and deploy" → Run workflow. The log on the VPS is
`/var/log/bpsl-deploy.log`.

## Rolling back

- Site: `cd /var/www/BPSL && mv build build.bad && mv build.previous build` (as root), or
  revert the commit on GitHub, which redeploys automatically.
- Backend: rolls back by itself if the health check fails. Otherwise revert
  the commit on GitHub.
