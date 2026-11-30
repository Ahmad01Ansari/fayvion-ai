const fs = require('fs');
let content = fs.readFileSync('src/constants/service-details.ts', 'utf-8');

const charts = {
  'digital-transformation': {
    title: 'System Efficiency Gains',
    dataKey: 'Efficiency %',
    xKey: 'Quarter',
    data: [
      { Quarter: 'Q1', 'Efficiency %': 30 },
      { Quarter: 'Q2', 'Efficiency %': 45 },
      { Quarter: 'Q3', 'Efficiency %': 70 },
      { Quarter: 'Q4', 'Efficiency %': 95 }
    ]
  },
  'custom-software': {
    title: 'User Adoption Rate',
    dataKey: 'Active Users',
    xKey: 'Month',
    data: [
      { Month: 'M1', 'Active Users': 100 },
      { Month: 'M2', 'Active Users': 450 },
      { Month: 'M3', 'Active Users': 1200 },
      { Month: 'M4', 'Active Users': 3400 },
      { Month: 'M5', 'Active Users': 5800 }
    ]
  },
  'mobile-app-development': {
    title: 'App Store Retention Rate',
    dataKey: 'Retention %',
    xKey: 'Week',
    data: [
      { Week: 'W1', 'Retention %': 85 },
      { Week: 'W2', 'Retention %': 78 },
      { Week: 'W3', 'Retention %': 72 },
      { Week: 'W4', 'Retention %': 68 },
      { Week: 'W8', 'Retention %': 65 }
    ]
  },
  'full-stack-engineering': {
    title: 'Deployment Frequency',
    dataKey: 'Releases',
    xKey: 'Quarter',
    data: [
      { Quarter: 'Q1', 'Releases': 12 },
      { Quarter: 'Q2', 'Releases': 24 },
      { Quarter: 'Q3', 'Releases': 45 },
      { Quarter: 'Q4', 'Releases': 98 }
    ]
  },
  'cloud-architecture': {
    title: 'Infrastructure Cost Optimization',
    dataKey: 'Cost (Thousands $)',
    xKey: 'Month',
    data: [
      { Month: 'Jan', 'Cost (Thousands $)': 120 },
      { Month: 'Feb', 'Cost (Thousands $)': 95 },
      { Month: 'Mar', 'Cost (Thousands $)': 75 },
      { Month: 'Apr', 'Cost (Thousands $)': 60 },
      { Month: 'May', 'Cost (Thousands $)': 45 }
    ]
  },
  'data-engineering': {
    title: 'Data Processing Latency',
    dataKey: 'Latency (ms)',
    xKey: 'Phase',
    data: [
      { Phase: 'Legacy', 'Latency (ms)': 4500 },
      { Phase: 'P1', 'Latency (ms)': 1200 },
      { Phase: 'P2', 'Latency (ms)': 450 },
      { Phase: 'P3', 'Latency (ms)': 120 },
      { Phase: 'Final', 'Latency (ms)': 45 }
    ]
  },
  'devops-ci-cd': {
    title: 'Deployment Time Reduction',
    dataKey: 'Minutes',
    xKey: 'Pipeline',
    data: [
      { Pipeline: 'Manual', 'Minutes': 240 },
      { Pipeline: 'Scripted', 'Minutes': 85 },
      { Pipeline: 'CI/CD v1', 'Minutes': 25 },
      { Pipeline: 'Automated', 'Minutes': 8 },
      { Pipeline: 'Optimized', 'Minutes': 3 }
    ]
  }
};

for (const [slug, chartData] of Object.entries(charts)) {
  const chartStr = JSON.stringify(chartData, null, 6).replace(/\n/g, '\n      ');
  
  // Find the block for caseStudy where overview is defined
  const regex = new RegExp('(\"?' + slug + '\"?\\s*:[\\s\\S]*?caseStudy\\s*:\\s*{[\\s\\S]*?overview\\s*:\\s*\".*?\")(,?\\s*})', 'g');
  
  content = content.replace(regex, (match, p1, p2) => {
    return p1 + ",\n      chart: " + chartStr + p2;
  });
}

fs.writeFileSync('src/constants/service-details.ts', content);
console.log('Update complete');
