# NextGen Skills Academy website

A responsive static website project for practising Docker containerisation and deployment to an AWS EC2 instance.

## Project files

```text
nextgen-skills-academy/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── README.md
```

**Dockerfile intentionally not included.** Create it as part of your next lab.

## Run locally

You can open `index.html` directly in a browser. For a local HTTP server, from this directory run:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deployment practice outline (EC2)

1. Launch an EC2 instance using an OS you are comfortable administering.
2. Configure its security group to allow SSH from your IP and HTTP traffic on the port you will use.
3. Connect to the instance and install Docker in your next lab.
4. Copy this project to the instance (for example, with `scp` or Git).
5. Write your own Dockerfile, build an image, and run a container with a host-to-container port mapping.
6. Browse to `http://<EC2-PUBLIC-IP>:<HOST-PORT>`.

Do not expose SSH (port 22) to the whole internet if you can restrict it to your own IP. This project is static; the enquiry form is a browser-side demo and does not transmit or store submissions.

## Customisation

- Update course details in `index.html`.
- Update colours, spacing, and responsive layout in `css/styles.css`.
- Update navigation and demo form behaviour in `js/main.js`.
- The phone and address are editable in the Contact section of `index.html`.
# hyderabad
