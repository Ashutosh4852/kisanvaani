FROM nginx:alpine

# Copy static voice-first web application to Nginx web root
COPY public /usr/share/nginx/html

# Expose port 8080 and configure Nginx to listen on 8080
RUN sed -i 's/listen       80;/listen       8080;/g' /etc/nginx/conf.d/default.conf

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
