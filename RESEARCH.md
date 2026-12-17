# Docker and CI/CD: research answers

## 1. What problem does Docker solve?

An app needs more than its code: a language runtime, libraries, system files and settings. If my laptop, the test server and production each have slightly different versions, the app can work in one place and fail in another. This is the "it works on my machine" problem.

Docker packs the app and what it needs into one image. The same image runs on my laptop, in the pipeline and on the server, so the environment stays the same. It also makes setup faster: a new developer runs one command instead of installing everything by hand.

Settings that differ between places, such as a database address, are passed in when the container starts.

## 2. Image vs container vs virtual machine

| | Image | Container | Virtual machine |
|---|---|---|---|
| What it is | A read-only package of the app and its dependencies | A running (or stopped) instance of an image | A full simulated computer |
| Operating system | Contains system files, but no kernel of its own | Shares the host's kernel | Has its own complete OS and kernel |
| Start time | Not something that runs | Usually seconds or less | Usually longer, as an OS has to boot |
| Size | Often tens to hundreds of MB | A thin writable layer on top of the image | Often several GB |
| Isolation | Not applicable | Good, but the kernel is shared | Stronger, because the kernel is separate |

An image is like a recipe, and a container is the dish made from it. One image can start many containers.

On Windows and Mac, Docker Desktop runs Linux containers inside a small Linux virtual machine, because they need a Linux kernel.

## 3. Dockerfile, volume, port mapping

**Dockerfile:** a text file with the steps for building an image, such as which base image to use, which files to copy and which command to start. `docker build` reads it. See the `Dockerfile` in this project.

**Volume:** storage that Docker keeps outside the container. Files written inside a container are lost when that container is removed, so data that must survive, such as a database, goes in a volume.

    docker run -v mydata:/var/lib/data my-image

This project has no volume because the app saves no data.

**Port mapping:** connects a port on my computer to a port inside the container. Without it, I can't open the app from my browser.

    docker run -p 8080:3000 docker-cicd-demo

The order is `computer:container`. Here, `localhost:8080` reaches port 3000 in the container. `EXPOSE 3000` in a Dockerfile only documents the port and does not open it.

## 4. Integration vs delivery vs deployment

| | What happens | Who releases to production? |
|---|---|---|
| Continuous integration | Developers merge small changes often, and every change is built and tested automatically | Not covered by this step |
| Continuous delivery | Every change that passes is also made ready to release | A person approves it |
| Continuous deployment | Every change that passes goes live | Nobody, it is automatic |

This project does continuous integration only. It tests the code and builds the image, but does not publish or deploy it.

## 5. Pipeline, stage, job, runner

- **Pipeline:** the whole automated process that starts after an event such as a push.
- **Stage:** a group of jobs at the same point in the pipeline, such as "test" or "build". By default, the next stage waits for the previous one to pass.
- **Job:** one unit of work made of steps, such as "run the tests".
- **Runner:** the machine that carries out a job.

GitLab uses all four words. GitHub Actions calls the pipeline a **workflow** and has no `stages` keyword. The order is set with `needs`. In this project, the `build` job has `needs: test`, so it runs only if `test` passes.

## 6. Where do pipeline secrets belong?

In the CI/CD platform's secret storage or a dedicated secrets manager, never in the code, the Dockerfile or the image.

- **GitHub:** repository **Settings > Secrets and variables > Actions**, used as `${{ secrets.NAME }}`
- **GitLab:** **Settings > CI/CD > Variables**, marked as masked and protected
- **Secrets manager:** for example HashiCorp Vault or AWS Secrets Manager

Good habits:

- Give each secret only the access it needs, and replace it regularly.
- Never print secrets in logs. Masking helps but can miss some cases.
- Add `.env` files to `.gitignore` and `.dockerignore`.
- If a secret is ever pushed to Git, replace it straight away. Deleting the line is not enough, because it stays in the history.

This project needs no secrets, because it does not log in to or publish anywhere.
