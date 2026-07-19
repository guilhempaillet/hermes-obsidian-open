# Hermes Obsidian opener

Static, client-only HTTPS wrapper for `obsidian://open` links. The encoded
Obsidian URI is carried in the URL fragment, which browsers do not send to the
web server.

Only the `obsidian://open` action and the `vault`, `file`, `heading`, and
`block` parameters are accepted. The page cannot create, append, or modify a
note.
