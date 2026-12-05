# OpenAMX Language Features

This is a repository of new feature ideas for the language syntax and other aspects of this project, including the accompanying CLI or Desktop App.
The core of the language can be found on the `src` directory.
When modifying the language, ensure the syntax highlighting tools are also updated both for the `vscode-extension` and the `desktop-app`.

## Document Graph View on Desktop App

In this version one single new feature is implemented. That is a new view available on the desktop-app.

This new view will present a graphical representation of all the documents in a project. Each document will be represented with a node in the graph and the imports, exports, data inputs and data outputs of each document will be represented as edges connecting the nodes (documents).

Given that AMX documents represent and compute knowledge, the new graph view will depict the Knowledge Graph represented by the project.

### Visual Style

The visual style should be consistent with the rest of the application, visually appealing and the position, size and other settings for the graph should be preserved on the already existing openamx settings stores.

Each node should show the title of the node (the first H1 header in the document) and a snippet of the first lines of text in it truncated by a set of elipsis characters ("...").

Architect the node/graph system in a way that enables us to expand to new types of nodes, edges and functionlality in future features of OpenAMX.

### Navigation

Given that this is a new view additional to the existing Code View / Document Renderer combination, the graph view should be presented as a new panel that, when active, replaces the existing Code/Document view.

The user will access this new Graph view by clicking on a new button that should be placed to the left site of the current "Project Files" button which is displayed on the document navigation panel currently shown on the left of the screen.

When there is an open/active document and the user clicks on this button, the graph will center around the active document (node). It will also enable the user to explore the rest of the documents on the project, and when a node is clicked, that document will be then opened and displayed on the UI.

An additional change to the existing project explorer panel is to make this left panel minimisable. This will behave similarly to the file explorer planel in VS Code.

### Dependencies

This new view should be built by leveraging the functionality of the Vue Flow library. The documentation can be read here: https://vueflow.dev/api-reference