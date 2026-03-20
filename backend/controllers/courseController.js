const Course = require('../models/Course');

const getCourses = async (req, res) => {
  try {
    const { interest } = req.query;
    let query = {};
    if (interest && interest !== 'All') {
      query.tags = { $in: [interest] };
    }
    const courses = await Course.find(query);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createInitialCourses = async (req, res) => {
  const sampleCourses = [
    {
      title: 'Advanced AI and Neural Mapping',
      description: 'Learn the core principles of intelligent systems and neutral networks for modern platforms.',
      tags: ['AI', 'Data Science'],
      hype: 'Exponential Growth', ctc: '$140k - $200k', companies: ['OpenAI', 'Google DeepMind', 'Tesla'],
      curriculum: [
        { title: 'Foundations of Neural Networks', description: 'Introduction to perceptrons and backpropagation.', order: 1 },
        { title: 'Deep Learning Architectures', description: 'Exploring CNNs, RNNs, and Transformers.', order: 2 },
        { title: 'LLM Fine-tuning', description: 'Fine tuning large language models on custom data.', order: 3 },
        { title: 'AI Deployment', description: 'Serving models via ONNX and TensorRT.', order: 4 }
      ]
    },
    {
      title: 'Precision Web Engineering',
      description: 'Master the frontend to backend orchestration using MERN stack and high-performance design.',
      tags: ['Web Dev', 'Fullstack'],
      hype: 'Stable & High Demand', ctc: '$110k - $160k', companies: ['Meta', 'Netflix', 'Airbnb'],
      curriculum: [
        { title: 'Reactive Frontends with React', description: 'React performance and state management details.', order: 1 },
        { title: 'API Driven Backends', description: 'Building REST and GraphQL services.', order: 2 },
        { title: 'Microservices with Node', description: 'Scaling Express.js servers.', order: 3 },
        { title: 'Cloud CI/CD', description: 'Deploying robust pipelines with GitHub Actions.', order: 4 }
      ]
    },
    {
      title: 'Strategic Cybersecurity',
      description: 'Understand the mechanisms of enterprise security, threat models, and secure architectures.',
      tags: ['Cybersecurity'],
      hype: 'Critical Need', ctc: '$120k - $180k', companies: ['CrowdStrike', 'Palo Alto Networks', 'Govt Defense'],
      curriculum: [
        { title: 'Security Architecture', description: 'Firewalls, WAF, and identity management.', order: 1 },
        { title: 'Penetration Testing', description: 'Ethical hacking and systemic vulnerability analysis.', order: 2 },
        { title: 'Cryptography', description: 'Advanced hashing and encryption protocols.', order: 3 },
        { title: 'Zero Trust Networks', description: 'Implementing zero-trust architecture in modern infra.', order: 4 }
      ]
    },
    {
      title: 'Data Engineering at Scale',
      description: 'Designing distributed data pipelines and massive data warehouses.',
      tags: ['Data Science'],
      hype: 'Rising Rapidly', ctc: '$130k - $190k', companies: ['Snowflake', 'Databricks', 'Amazon'],
      curriculum: [
        { title: 'Data Warehousing', description: 'Redshift, BigQuery, and Snowflake.', order: 1 },
        { title: 'Stream Processing', description: 'Apache Kafka and Real-time analytics.', order: 2 },
        { title: 'ETL Pipelines', description: 'Orchestrating workflows with Apache Airflow.', order: 3 }
      ]
    },
    {
      title: 'Machine Learning Infrastructure',
      description: 'Building robust MLOps systems to sustain complex AI models.',
      tags: ['AI'],
      hype: 'Surging', ctc: '$150k - $220k', companies: ['NVIDIA', 'Hugging Face', 'Scale AI'],
      curriculum: [
        { title: 'Model Registry', description: 'Version control for datasets and weights.', order: 1 },
        { title: 'Distributed Training', description: 'Multi-GPU orchestration via Kubernetes.', order: 2 },
        { title: 'Inference Optimization', description: 'Reducing latency in real-time APIs.', order: 3 }
      ]
    },
    {
      title: 'Next-Gen Mobile Automation',
      description: 'React Native and Flutter pipelines for cross-device synchronization.',
      tags: ['Web Dev', 'Fullstack'],
      hype: 'Constant Demand', ctc: '$100k - $150k', companies: ['Uber', 'Spotify', 'Discord'],
      curriculum: [
        { title: 'Cross-platform Foundations', description: 'Understanding bridge architectures.', order: 1 },
        { title: 'State Management across Devices', description: 'Redux offline and MMKV.', order: 2 },
        { title: 'Native Integrations', description: 'Swift and Kotlin bridging.', order: 3 }
      ]
    },
    {
      title: 'Quantum Computing Theory',
      description: 'Theoretical models and algorithmic programming for Quantum bits.',
      tags: ['Data Science', 'AI'],
      hype: 'Future Proof', ctc: '$160k - $250k', companies: ['IBM Quantum', 'Google QCS', 'Rigetti'],
      curriculum: [
        { title: 'Quantum Gates', description: 'Understanding superposition and entanglement.', order: 1 },
        { title: 'Shor & Grover Algorithms', description: 'Breaking legacy cryptography.', order: 2 },
        { title: 'Qiskit Implementation', description: 'Programming with IBM libraries.', order: 3 }
      ]
    },
    {
      title: 'Blockchain Architecture',
      description: 'Building secure Ledger systems and decentralized apps.',
      tags: ['Web Dev', 'Cybersecurity'],
      hype: 'Niche & High Paying', ctc: '$140k - $200k', companies: ['Coinbase', 'Binance', 'ConsenSys'],
      curriculum: [
        { title: 'Smart Contracts', description: 'Solidity and Ethereum Virtual Machine.', order: 1 },
        { title: 'DeFi Protocols', description: 'Liquidity pools and dynamic staking.', order: 2 },
        { title: 'Zero Knowledge Rollups', description: 'Layer 2 scaling solutions.', order: 3 }
      ]
    },
    {
      title: 'Cloud Native Architecture',
      description: 'Mastering Kubernetes, Docker, and Service Meshes.',
      tags: ['Fullstack'],
      hype: 'Enterprise Standard', ctc: '$130k - $180k', companies: ['AWS', 'Microsoft Azure', 'RedHat'],
      curriculum: [
        { title: 'Containerization', description: 'Deep dive into Docker internals', order: 1 },
        { title: 'Cluster Management', description: 'K8s pods, deployments, and nodes.', order: 2 },
        { title: 'Service Mesh', description: 'Istio and traffic routing.', order: 3 }
      ]
    },
    {
      title: 'Autonomous Robotics',
      description: 'Computer vision and reinforcement learning for physical agents.',
      tags: ['AI'],
      hype: 'Breakthrough Edge', ctc: '$150k - $230k', companies: ['Boston Dynamics', 'Waymo', 'Cruise'],
      curriculum: [
        { title: 'Kinematics', description: 'Movement mapping in 3D space.', order: 1 },
        { title: 'LiDAR Processing', description: 'Sensor fusion and computer vision.', order: 2 },
        { title: 'Reinforcement Learning', description: 'Proximal Policy Optimization for walking.', order: 3 }
      ]
    },
    {
      title: 'FinTech Engineering',
      description: 'High-frequency trading architectures and ledger security.',
      tags: ['Fullstack', 'Data Science'],
      hype: 'High Reward', ctc: '$200k+', companies: ['Jane Street', 'Stripe', 'Plaid'],
      curriculum: [
        { title: 'Low Latency Systems', description: 'C++ and Rust for trading engines.', order: 1 },
        { title: 'Ledger Mathematics', description: 'Reconciliation and eventual consistency.', order: 2 },
        { title: 'Financial Risk APIs', description: 'Building PCI DSS compliant microservices.', order: 3 }
      ]
    },
    {
      title: 'Bioinformatics & AI',
      description: 'Using compute to map genomes and simulate protein folding.',
      tags: ['Data Science', 'AI'],
      hype: 'Revolutionary', ctc: '$140k - $190k', companies: ['Genentech', 'Illumina', 'DeepMind'],
      curriculum: [
        { title: 'Genomic Sequencing', description: 'Data structures for DNA.', order: 1 },
        { title: 'AlphaFold Structures', description: 'Protein folding neural architectures.', order: 2 },
        { title: 'Clinical Trial Modeling', description: 'Simulating data with GANs.', order: 3 }
      ]
    },
    {
      title: 'Advanced UI/UX Animation',
      description: 'WebGL, Three.js, and complex interaction engineering.',
      tags: ['Web Dev'],
      hype: 'Aesthetic Demand', ctc: '$100k - $150k', companies: ['Apple', 'Vercel', 'Stripe'],
      curriculum: [
        { title: 'CSS GPU Acceleration', description: 'Paint bottlenecks and composite layers.', order: 1 },
        { title: 'WebGL Basics', description: 'Shaders and rendering loops.', order: 2 },
        { title: 'Three.js React Fiber', description: 'Declarative 3D scenes.', order: 3 }
      ]
    },
    {
      title: 'Rust for Systems Programming',
      description: 'Memory safety without garbage collection strategies.',
      tags: ['Cybersecurity', 'Fullstack'],
      hype: 'Developer Favorite', ctc: '$130k - $180k', companies: ['Cloudflare', 'Discord', 'AWS'],
      curriculum: [
        { title: 'Borrow Checker', description: 'Understanding ownership and lifetimes.', order: 1 },
        { title: 'Fearless Concurrency', description: 'Mutex and Arc implementation.', order: 2 },
        { title: 'WASM Compilation', description: 'Running Rust in the browser.', order: 3 }
      ]
    },
    {
      title: 'Algorithmic Systems Design',
      description: 'The definitive guide to cracking FAANG systems design interviews.',
      tags: ['Fullstack'],
      hype: 'Evergreen', ctc: '$200k - $300k', companies: ['Google', 'Meta', 'Amazon'],
      curriculum: [
        { title: 'Data Partitioning', description: 'Sharding and consistent hashing.', order: 1 },
        { title: 'Caching Strategies', description: 'Write-through, write-back, and eviction.', order: 2 },
        { title: 'Rate Limiting', description: 'Token buckets and leaky buckets.', order: 3 }
      ]
    },
    {
      title: 'Embedded IoT Security',
      description: 'Securing the physical layer and hardware interfaces.',
      tags: ['Cybersecurity'],
      hype: 'Growing Threat Vector', ctc: '$110k - $150k', companies: ['Cisco', 'Siemens', 'Tesla'],
      curriculum: [
        { title: 'Hardware Trojans', description: 'Detecting physical anomalies.', order: 1 },
        { title: 'Firmware Reversing', description: 'Extracting secrets from binaries.', order: 2 },
        { title: 'RF Interception', description: 'Radio frequency hacking.', order: 3 }
      ]
    },
    {
      title: 'LLM Prompt Engineering',
      description: 'Optimizing inputs for maximal output efficiency in transformers.',
      tags: ['AI'],
      hype: 'Peaking', ctc: '$100k - $140k', companies: ['Anthropic', 'OpenAI', 'Copy.ai'],
      curriculum: [
        { title: 'Few Shot & Chain of Thought', description: 'Reasoning extraction.', order: 1 },
        { title: 'RAG Construction', description: 'Retrieval Augmented Generation with vector BDs.', order: 2 },
        { title: 'Agentic Workflows', description: 'Building autonomous loops.', order: 3 }
      ]
    },
    {
      title: 'Spatial Computing',
      description: 'Developing for VisionOS, VR, and AR platforms.',
      tags: ['Web Dev', 'Fullstack'],
      hype: 'Future Iteration', ctc: '$140k - $190k', companies: ['Apple', 'Meta Reality Labs'],
      curriculum: [
        { title: 'Mixed Reality Tracking', description: 'Spatial anchors and movement.', order: 1 },
        { title: 'Unity & C#', description: 'Game engine fundamentals.', order: 2 },
        { title: 'Haptic Feedback', description: 'Sensory interaction design.', order: 3 }
      ]
    },
    {
      title: 'Database Engine Design',
      description: 'Writing custom databases from scratch: B-trees, WAL, and MVCC.',
      tags: ['Data Science', 'Fullstack'],
      hype: 'Core Fundamentals', ctc: '$160k - $220k', companies: ['Oracle', 'MongoDB', 'PlanetScale'],
      curriculum: [
        { title: 'B-Tree Implementation', description: 'Memory pages and indexing.', order: 1 },
        { title: 'Write Ahead Logs', description: 'Crash recovery guarantees.', order: 2 },
        { title: 'MVCC', description: 'Multi-version concurrency control.', order: 3 }
      ]
    },
    {
      title: 'Advanced OS Development',
      description: 'Writing kernels, bootloaders, and drivers in C/Assembly.',
      tags: ['Cybersecurity'],
      hype: 'Deep Specialty', ctc: '$140k - $180k', companies: ['Microsoft', 'Linux Foundation', 'Apple'],
      curriculum: [
        { title: 'Booting x86', description: 'Real mode to protected mode.', order: 1 },
        { title: 'Memory Paging', description: 'Virtual memory translation.', order: 2 },
        { title: 'Scheduler Algorithms', description: 'Round robin, CFS.', order: 3 }
      ]
    }
  ];

  try {
    await Course.deleteMany({});
    await Course.insertMany(sampleCourses);
    res.json({ message: '20 Expanded Courses Imported' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getCourses, getCourseById, createInitialCourses };
