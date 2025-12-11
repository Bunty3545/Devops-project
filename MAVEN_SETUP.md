# Maven Setup Instructions

## Prerequisites
- **Java JDK 17+**: Ensure Java is installed and `java -version` works in your terminal.

## Installing Maven on Windows

You can install Maven using **Chocolatey** (recommended) or manually.

### Option 1: Using Chocolatey
1. Open PowerShell as Administrator.
2. Run the following command:
   ```powershell
   choco install maven
   ```
3. Verify installation:
   ```powershell
   mvn -version
   ```

### Option 2: Manual Installation
1. Download the binary zip archive from the [Apache Maven Website](https://maven.apache.org/download.cgi).
2. Extract the archive to a directory, e.g., `C:\Program Files\Maven`.
3. Add the `bin` directory of the extracted folder to your `PATH` environment variable.
   - Search for "Edit the system environment variables" in Windows.
   - Click "Environment Variables".
   - Under "System variables", find `Path` and click "Edit".
   - Click "New" and add the path to the `bin` folder (e.g., `C:\Program Files\Maven\apache-maven-3.x.x\bin`).
4. Verify installation:
   ```powershell
   mvn -version
   ```

## How to Build and Run This Project

1. **Build the project:**
   ```powershell
   mvn clean install
   ```

2. **Run the application:**
   ```powershell
   mvn exec:java
   ```
