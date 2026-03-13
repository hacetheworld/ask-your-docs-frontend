## RAG ask-your-docs – Frontend

This repository contains the frontend UI for the RAG (Retrieval Augmented Generation) Document Assistant.

The application allows users to upload documents and ask questions about them. Instead of manually reading through long files, users can interact with the system through a chat-style interface and receive context-aware answers generated using an LLM.

The frontend provides an intuitive interface where users can upload files such as PDF, TXT, or Word documents, and then ask questions related to the content of those documents.

# 🚀 Overview

The goal of this project is to make document interaction easier and faster by combining:

Document upload

Semantic search

AI-generated responses

## Once a document is uploaded, it is processed by the backend RAG pipeline which:

Extracts the text

Generates embeddings

Stores them in a vector database

Retrieves relevant context when the user asks a question

Uses an LLM to generate a structured answer

## The frontend communicates with the backend APIs to display responses in a clean and user-friendly format.

✨ Features

📄 Upload documents (PDF, TXT, DOC/DOCX)

💬 Ask questions related to uploaded documents

🔎 Semantic search using embeddings

🤖 AI-generated responses using an LLM

📑 Summarized and well-structured answers instead of raw text

⚡ Fast and simple chat-style interface

# 🧠 Use Cases

This application can be useful in many scenarios, such as:

Internal company documentation assistant

Customer support knowledge base

Document-based chatbot

Research document exploration

Legal or policy document querying

Instead of manually searching through long documents, users can simply ask questions and receive precise answers instantly.

# 🏗 Architecture

Frontend UI → Backend API → Embeddings + Vector Database → LLM Response

Flow:

User uploads a document through the UI.

The document is sent to the backend for processing.

The backend generates embeddings and stores them in a vector database.

When the user asks a question, relevant document chunks are retrieved.

The LLM generates a final answer using the retrieved context.

The response is displayed in the UI.

⚙️ Tech Stack

Basci html,css,js

# 🔗 Related Repository

Backend Repository:
Handles:https://github.com/hacetheworld/ask-your-docs-backend


#### Follow me : https://github.com/hacetheworld

