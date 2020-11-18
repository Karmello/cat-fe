# Ask The World App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

- master url

        http://ask-the-world-master-1144547669.eu-central-1.elb.amazonaws.com

- connect to MONGO

        mongo "mongodb+srv://cluster0.wrpq7.mongodb.net/ask-the-world-dev" --username admin

- generate new ssh key

        ssh-keygen -t ed25519 -C "user@email.com"

- SSH to AWS EC2 instance

        ssh -i ask-the-world-dev.pem ubuntu@18.157.177.34

- check code-deploy-agent status on EC2

        sudo service codedeploy-agent status

- list all PM2 deamons

        sudo ps aux | grep pm2