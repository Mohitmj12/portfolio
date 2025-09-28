import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal, Code, Play } from 'lucide-react';
import { DynamicSectionHeader } from './DynamicSectionHeader';

export const SimpleTerminalSection: React.FC = () => {
  const [currentSession, setCurrentSession] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [showCommands, setShowCommands] = useState(false);

  const codeSessions = [
    {
      filename: 'ml_model.py',
      language: 'python',
      lines: [
        "import pandas as pd",
        "import numpy as np",
        "from sklearn.model_selection import train_test_split",
        "from sklearn.ensemble import RandomForestClassifier",
        "from sklearn.metrics import classification_report",
        "",
        "# Load and prepare data",
        "df = pd.read_csv('customer_data.csv')",
        "X = df.drop('target', axis=1)",
        "y = df['target']",
        "",
        "# Split data",
        "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)",
        "",
        "# Train model",
        "model = RandomForestClassifier(n_estimators=100, random_state=42)",
        "model.fit(X_train, y_train)",
        "",
        "# Evaluate",
        "predictions = model.predict(X_test)",
        "print(classification_report(y_test, predictions))"
      ],
      commands: [
        "$ python ml_model.py",
        "✓ Model trained successfully",
        "✓ Accuracy: 94.2%",
        "✓ F1-Score: 0.891",
        "Model saved to: /models/customer_classifier.pkl"
      ]
    },
    {
      filename: 'data_analysis.sql',
      language: 'sql',
      lines: [
        "SELECT ",
        "    customer_id,",
        "    COUNT(*) as total_orders,",
        "    SUM(order_value) as lifetime_value,",
        "    AVG(order_value) as avg_order_value,",
        "    MAX(order_date) as last_order_date",
        "FROM orders o",
        "JOIN customers c ON o.customer_id = c.id",
        "WHERE o.order_date >= '2024-01-01'",
        "GROUP BY customer_id",
        "HAVING COUNT(*) > 5",
        "ORDER BY lifetime_value DESC",
        "LIMIT 100;"
      ],
      commands: [
        "$ psql -d analytics -f data_analysis.sql",
        "✓ Query executed successfully",
        "✓ 100 rows returned",
        "✓ Top customer LTV: $15,847",
        "Query completed in 0.234s"
      ]
    },
    {
      filename: 'api_service.ts',
      language: 'typescript',
      lines: [
        "import express, { Request, Response } from 'express';",
        "import { validateUser, generateToken } from './auth';",
        "import { UserRepository } from './repositories';",
        "",
        "const app = express();",
        "const userRepo = new UserRepository();",
        "",
        "app.use(express.json());",
        "",
        "app.post('/api/auth/login', async (req: Request, res: Response) => {",
        "  try {",
        "    const { email, password } = req.body;",
        "    const user = await validateUser(email, password);",
        "    ",
        "    if (!user) {",
        "      return res.status(401).json({ error: 'Invalid credentials' });",
        "    }",
        "    ",
        "    const token = generateToken(user.id);",
        "    res.json({ token, user: { id: user.id, email: user.email } });",
        "  } catch (error) {",
        "    res.status(500).json({ error: 'Internal server error' });",
        "  }",
        "});"
      ],
      commands: [
        "$ npm run build",
        "✓ TypeScript compiled successfully",
        "✓ Bundle size: 2.4MB",
        "$ npm start",
        "✓ Server running on port 3000"
      ]
    },
    {
      filename: 'dashboard.js',
      language: 'javascript',
      lines: [
        "import React, { useState, useEffect } from 'react';",
        "import { fetchAnalytics, fetchMetrics } from '../api';",
        "import { Chart } from '../components/Chart';",
        "",
        "const Dashboard = () => {",
        "  const [analytics, setAnalytics] = useState(null);",
        "  const [metrics, setMetrics] = useState([]);",
        "  const [loading, setLoading] = useState(true);",
        "",
        "  useEffect(() => {",
        "    const loadData = async () => {",
        "      try {",
        "        const [analyticsData, metricsData] = await Promise.all([",
        "          fetchAnalytics(),",
        "          fetchMetrics()",
        "        ]);",
        "        setAnalytics(analyticsData);",
        "        setMetrics(metricsData);",
        "      } catch (error) {",
        "        console.error('Failed to load dashboard data:', error);",
        "      } finally {",
        "        setLoading(false);",
        "      }",
        "    };",
        "    loadData();",
        "  }, []);"
      ],
      commands: [
        "$ npm run dev",
        "✓ React app started",
        "✓ Development server: http://localhost:3000",
        "✓ Hot reload enabled",
        "Dashboard loaded successfully"
      ]
    },
    {
      filename: 'optimizer.cpp',
      language: 'cpp',
      lines: [
        "#include <iostream>",
        "#include <vector>",
        "#include <algorithm>",
        "#include <chrono>",
        "",
        "class DataProcessor {",
        "private:",
        "    std::vector<int> data;",
        "    ",
        "public:",
        "    void processLargeDataset(const std::vector<int>& input) {",
        "        auto start = std::chrono::high_resolution_clock::now();",
        "        ",
        "        // Parallel processing with OpenMP",
        "        #pragma omp parallel for",
        "        for (size_t i = 0; i < input.size(); ++i) {",
        "            data.push_back(input[i] * 2 + 1);",
        "        }",
        "        ",
        "        std::sort(data.begin(), data.end());",
        "        ",
        "        auto end = std::chrono::high_resolution_clock::now();",
        "        auto duration = std::chrono::duration_cast<std::chrono::milliseconds>(end - start);",
        "        std::cout << \"Processing completed in: \" << duration.count() << \"ms\" << std::endl;",
        "    }",
        "};"
      ],
      commands: [
        "$ g++ -O3 -fopenmp -o optimizer optimizer.cpp",
        "✓ Compilation successful",
        "$ ./optimizer",
        "✓ Processing 1M records...",
        "Processing completed in: 45ms"
      ]
    },
    {
      filename: 'scraper.py',
      language: 'python',
      lines: [
        "import requests",
        "from bs4 import BeautifulSoup",
        "import pandas as pd",
        "import time",
        "",
        "def scrape_products(url):",
        "    headers = {'User-Agent': 'Mozilla/5.0...'}",
        "    response = requests.get(url, headers=headers)",
        "    soup = BeautifulSoup(response.content, 'html.parser')",
        "    ",
        "    products = []",
        "    for item in soup.find_all('div', class_='product-item'):",
        "        name = item.find('h3').text.strip()",
        "        price = item.find('span', class_='price').text",
        "        rating = item.find('div', class_='rating')['data-rating']",
        "        ",
        "        products.append({",
        "            'name': name,",
        "            'price': price,",
        "            'rating': float(rating)",
        "        })",
        "        ",
        "    return products",
        "",
        "# Scrape multiple pages",
        "all_products = []",
        "for page in range(1, 11):",
        "    url = f'https://example-store.com/products?page={page}'",
        "    products = scrape_products(url)",
        "    all_products.extend(products)",
        "    time.sleep(1)  # Be respectful",
        "",
        "df = pd.DataFrame(all_products)",
        "df.to_csv('scraped_products.csv', index=False)",
        "print(f'Scraped {len(df)} products successfully!')"
      ],
      commands: [
        "$ python scraper.py",
        "✓ Scraping page 1/10...",
        "✓ Scraping page 5/10...",
        "✓ Scraping page 10/10...",
        "Scraped 247 products successfully!"
      ]
    },
    {
      filename: 'docker-compose.yml',
      language: 'docker',
      lines: [
        "version: '3.8'",
        "",
        "services:",
        "  web:",
        "    build: .",
        "    ports:",
        "      - \"3000:3000\"",
        "    environment:",
        "      - NODE_ENV=production",
        "      - DB_HOST=postgres",
        "    depends_on:",
        "      - postgres",
        "      - redis",
        "",
        "  postgres:",
        "    image: postgres:14",
        "    environment:",
        "      POSTGRES_DB: myapp",
        "      POSTGRES_USER: user",
        "      POSTGRES_PASSWORD: password",
        "    volumes:",
        "      - postgres_data:/var/lib/postgresql/data",
        "",
        "  redis:",
        "    image: redis:7-alpine",
        "    ports:",
        "      - \"6379:6379\"",
        "",
        "volumes:",
        "  postgres_data:"
      ],
      commands: [
        "$ docker-compose up -d",
        "✓ Building web service...",
        "✓ Starting postgres...",
        "✓ Starting redis...",
        "✓ All services running successfully"
      ]
    }
  ];

  const session = codeSessions[currentSession];

  // Character-by-character typing effect
  useEffect(() => {
    if (currentLine < session.lines.length) {
      const currentLineText = session.lines[currentLine];
      
      if (currentChar < currentLineText.length) {
        const timer = setTimeout(() => {
          setCurrentChar(currentChar + 1);
          
          // Update displayed lines - only update the current line being typed
          setDisplayedLines(prev => {
            const newLines = [...prev];
            newLines[currentLine] = currentLineText.slice(0, currentChar + 1);
            return newLines;
          });
        }, Math.random() * 50 + 30); // Random typing speed: 30-80ms per character
        
        return () => clearTimeout(timer);
      } else {
        // Complete current line and move to next line
        const timer = setTimeout(() => {
          setDisplayedLines(prev => {
            const newLines = [...prev];
            newLines[currentLine] = currentLineText; // Ensure complete line is set
            return newLines;
          });
          setCurrentLine(currentLine + 1);
          setCurrentChar(0);
        }, 500); // Pause before next line
        
        return () => clearTimeout(timer);
      }
    } else if (!showCommands) {
      // Show terminal commands after all code is typed
      const timer = setTimeout(() => {
        setShowCommands(true);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Reset to next random session after showing commands
      const timer = setTimeout(() => {
        const nextSession = Math.floor(Math.random() * codeSessions.length);
        setCurrentSession(nextSession);
        setCurrentLine(0);
        setCurrentChar(0);
        setShowCommands(false);
        setDisplayedLines([]);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [currentLine, currentChar, showCommands, session.lines, codeSessions.length]);

  return (
    <>
      <DynamicSectionHeader
        icon={Play}
        title="Live Coding Sessions"
        subtitle="Real-Time Development"
        description="Explore my development environment where I work with various programming languages and technologies. These live coding sessions showcase real-world projects and demonstrate my problem-solving approach across different domains."
        id="terminal"
        variant="coding"
      />
      
      <section className="py-20 px-4 bg-background text-foreground">
        <div className="max-w-4xl mx-auto">

        <div className="grid md:grid-cols-2 gap-6">
          {/* Code Editor */}
          <motion.div 
            className="bg-terminal border border-terminal rounded-lg overflow-hidden shadow-lg touch-feedback-card cursor-pointer"
            whileHover={{ 
              y: -4, 
              scale: 1.02,
              boxShadow: "0 15px 30px -5px rgba(0, 0, 0, 0.2)",
              transition: { duration: 0.25 } 
            }}
            whileTap={{ 
              y: -1, 
              scale: 1.01,
              transition: { duration: 0.15 } 
            }}
          >
            <div className="bg-terminal-header px-4 py-2 border-b border-terminal flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <motion.div 
                  className="w-3 h-3 bg-red-500 rounded-full touch-feedback-subtle cursor-pointer"
                  whileHover={{ scale: 1.2, y: -1 }}
                  whileTap={{ scale: 1.1, y: 0.5 }}
                ></motion.div>
                <motion.div 
                  className="w-3 h-3 bg-yellow-500 rounded-full touch-feedback-subtle cursor-pointer"
                  whileHover={{ scale: 1.2, y: -1 }}
                  whileTap={{ scale: 1.1, y: 0.5 }}
                ></motion.div>
                <motion.div 
                  className="w-3 h-3 bg-green-500 rounded-full touch-feedback-subtle cursor-pointer"
                  whileHover={{ scale: 1.2, y: -1 }}
                  whileTap={{ scale: 1.1, y: 0.5 }}
                ></motion.div>
                <span className="ml-4 text-sm text-terminal">{session.filename}</span>
              </div>
              <div className="text-xs text-terminal-comment px-2 py-1 bg-terminal rounded">
                {session.language.toUpperCase()}
              </div>
            </div>
            <div className="p-4 font-mono text-sm min-h-[350px] bg-terminal">
              {displayedLines.map((line, index) => (
                <div key={index} className="mb-2">
                  <span className="text-terminal-comment mr-4 select-none">{String(index + 1).padStart(2, ' ')}</span>
                  <span className="text-terminal">{line}</span>
                </div>
              ))}
              {/* Cursor - only show if currently typing */}
              {currentLine < session.lines.length && currentChar < session.lines[currentLine].length && (
                <div className="mb-2 flex items-center">
                  <span className="text-terminal-comment mr-4 select-none">{String(currentLine + 1).padStart(2, ' ')}</span>
                  <span className="text-terminal">{displayedLines[currentLine] || ''}</span>
                  <span className="animate-pulse bg-terminal-accent w-2 h-4 inline-block ml-1"></span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Terminal */}
          <motion.div 
            className="bg-terminal border border-terminal rounded-lg overflow-hidden shadow-lg touch-feedback-card cursor-pointer"
            whileHover={{ 
              y: -4, 
              scale: 1.02,
              boxShadow: "0 15px 30px -5px rgba(0, 0, 0, 0.2)",
              transition: { duration: 0.25 } 
            }}
            whileTap={{ 
              y: -1, 
              scale: 1.01,
              transition: { duration: 0.15 } 
            }}
          >
            <div className="bg-terminal-header px-4 py-2 border-b border-terminal flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-terminal" />
                <span className="text-sm text-terminal">Terminal</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-terminal-accent rounded-full animate-pulse"></div>
                <span className="text-xs text-terminal-accent">LIVE</span>
              </div>
            </div>
            <div className="p-4 font-mono text-sm min-h-[350px] bg-terminal">
              {showCommands ? (
                <>
                  {session.commands.map((cmd, index) => (
                    <div key={index} className="mb-3">
                      {cmd.startsWith('$') ? (
                        <div className="flex items-center space-x-2">
                          <span className="text-terminal-accent">mohit@dev:~$</span>
                          <span className="text-terminal">{cmd.slice(2)}</span>
                        </div>
                      ) : cmd.startsWith('✓') ? (
                        <div className="text-terminal-accent flex items-center space-x-2">
                          <span>✓</span>
                          <span>{cmd.slice(2)}</span>
                        </div>
                      ) : (
                        <div className="text-terminal-comment pl-4 flex items-center space-x-2">
                          <span className="text-terminal-accent">→</span>
                          <span>{cmd}</span>
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="flex items-center space-x-2 mt-4 text-terminal-comment">
                    <span className="text-terminal-accent">mohit@dev:~$</span>
                    <span className="animate-pulse bg-terminal-accent w-2 h-4 inline-block"></span>
                  </div>
                </>
              ) : currentLine >= session.lines.length ? (
                <div className="flex items-center space-x-2 text-yellow-400">
                  <span className="text-terminal-accent">mohit@dev:~$</span>
                  <span>Executing...</span>
                  <div className="flex space-x-1 ml-2">
                    <div className="w-1 h-1 bg-yellow-400 rounded-full animate-bounce"></div>
                    <div className="w-1 h-1 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-1 h-1 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <span className="text-terminal-accent">mohit@dev:~$</span>
                  <span className="animate-pulse bg-terminal-accent w-2 h-4 inline-block"></span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
        </div>
      </section>
    </>
  );
};