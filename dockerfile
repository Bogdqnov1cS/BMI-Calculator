FROM nginx:apline

COPY . .

EXPOSE 80

CMD [ "NGINX", "-g", "daemon off;" ]