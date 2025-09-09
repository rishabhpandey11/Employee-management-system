# 📦 Start with a very lightweight version of Node.js that uses Alpine Linux.
# This keeps the final Docker image small and efficient.
FROM node:alpine  

# 📁 Set the "working directory" inside the container to /app.
# All the following commands (like copying files or installing packages) will run inside this folder.
WORKDIR /app

# 📂 Copy everything from your current project folder on your computer into the /app folder in the container.
# This includes your Angular project files, package.json, etc.
COPY . /app

# 🛠️ Install the Angular CLI globally in the container so we can use commands like `ng serve`.
RUN npm install -g @angular/cli

# 📥 Install all the npm packages your Angular project needs, as listed in package.json.
# This installs things like Angular libraries, dependencies, etc.
RUN npm install

# 🚀 This is the command that runs when the container starts.
# It tells Angular to start the development server and serve your app on port 4200.
# `--host 0.0.0.0` allows the app to be accessible from outside the container (e.g. your browser).
CMD ["ng", "serve", "--host", "0.0.0.0"]


# Step
# 	Create a Dockerfile
# 	Build Docker Image
# 	Run Docker Container
# 	(Optional) Use Docker Compose for multi-service apps