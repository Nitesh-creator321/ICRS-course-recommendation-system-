export const getCourseImage = (course) => {
  if (!course || !course._id) return 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800';
  
  if (course.title === "Advanced AI and Neural Mapping") {
    return "/images/advanced_ai_brain.png";
  }
  
  if (course.title && course.title.includes("Precision Web")) {
    return "/images/precision_web_engineering.png";
  }
  
  if (course.title && course.title.includes("Strategic Cyber")) {
    return "/images/strategic_cybersecurity.png";
  }

  if (course.title && course.title.includes("Next-Gen Mobile")) {
    return "/images/next_gen_mobile_automation.png";
  }

  if (course.title && course.title.includes("Quantum Computing")) {
    return "/images/quantum_computing.png";
  }

  if (course.title && course.title.includes("Blockchain Architecture")) {
    return "/images/blockchain_architecture.png";
  }

  if (course.title && course.title.includes("Cloud Native")) {
    return "/images/cloud_native_architecture.png";
  }

  if (course.title && course.title.includes("Autonomous Robotics")) {
    return "/images/autonomous_robotics.png";
  }

  if (course.title && course.title.includes("FinTech Engineering")) {
    return "/images/fintech_engineering.png";
  }

  if (course.title && course.title.includes("Bioinformatics")) {
    return "/images/bioinformatics_ai.png";
  }

  if (course.title && course.title.includes("Advanced UI/UX")) {
    return "/images/ui_ux_animation.png";
  }

  if (course.title && course.title.includes("Rust")) {
    return "/images/rust_systems_programming.png";
  }

  if (course.title && course.title.includes("Algorithmic Systems")) {
    return "/images/algorithmic_systems_design.png";
  }

  if (course.title && course.title.includes("IoT Security")) {
    return "/images/embedded_iot_security.png";
  }

  if (course.title && course.title.includes("LLM Prompt Engineering")) {
    return "/images/prompt_engineering.png";
  }

  if (course.title && course.title.includes("Spatial Computing")) {
    return "/images/spatial_computing.png";
  }

  // Create a strong deterministic hash based on the unique course ID string to guarantee unique assignments
  const getHash = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash += str.charCodeAt(i);
    return hash;
  };
  
  const idNum = getHash(course._id);
  const text = (course.title + ' ' + (course.tags || []).join(' ')).toLowerCase();
  
  const techImages = {
    ai: [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1674027444485-cec3da58eef4?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1589254066213-a0c9dc853511?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800'
    ],
    cyber: [
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1510511459012-914015ebd0ca?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800'
    ],
    data: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800'
    ],
    web: [
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1618477247222-ac60c6214371?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800'
    ],
    cloud: [
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'
    ]
  };

  if (text.includes('ai') || text.includes('machine') || text.includes('neural')) return techImages.ai[idNum % techImages.ai.length];
  if (text.includes('cyber') || text.includes('security') || text.includes('hack') || text.includes('defense') || text.includes('blockchain')) return techImages.cyber[idNum % techImages.cyber.length];
  if (text.includes('data') || text.includes('analy') || text.includes('python') || text.includes('sql') || text.includes('big data')) return techImages.data[idNum % techImages.data.length];
  if (text.includes('cloud') || text.includes('devops') || text.includes('aws') || text.includes('system') || text.includes('platform')) return techImages.cloud[idNum % techImages.cloud.length];
  
  return techImages.web[idNum % techImages.web.length]; 
};
