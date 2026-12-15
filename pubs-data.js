// Abstracts and figures for the publication previews (figures in img/pubs/).
// Keyed by each publication's link in the list. Figures: [file, width, height].
window.PUBS_DATA = {
 "https://doi.org/10.5194/esd-17-687-2026": {
  "abstract": "Earth system datasets continue to expand in size and complexity, making it increasingly difficult for non-experts to explore satellite observations and model outputs. We argue that new avenues for data exploration are needed to lower this barrier. Here we present the first interactive, touch-enabled physical data cube that allows users to explore any Earth system dataset intuitively across space, time, and variables. Exhibiting the physical data cube at a major conference showed that users could easily explore and identify patterns in atmospheric and land-surface data through direct physical interaction, demonstrating the system's potential for scientific discovery, education and public engagement.",
  "figs": [
   [
    "2026-physical-2.webp",
    720,
    523,
    1
   ],
   [
    "2026-physical-3.webp",
    720,
    478,
    1
   ]
  ]
 },
 "https://doi.org/10.1080/20964471.2025.2471646": {
  "abstract": "Visualization is key for interpreting the rapid growth of gridded, spatio-temporal data sets in Earth system sciences. However, today’s tools are often designed as standalone applications, insufficiently integrated into scientific workflows, and typically not designed for directly interacting with data. Here, we introduce “Lexcube for Jupyter”, an open-source tool designed to facilitate the interactive visualization of 3D data cubes within Jupyter notebooks. This integration aims to empower researchers to more effectively interpret complex datasets, e.g. during model development, data curation, or for model-data comparisons. Lexcube for Jupyter builds upon the established Lexcube.org architecture by Söchting et al. (2024), but is substantially advanced in order to make it part of a scientific Python workflow. Lexcube for Jupyter includes efficient data handling strategies, such as chunked data access and caching, as well as the implementation of LZ4 compression to optimize performance during interactive sessions. Employing the described techniques, Lexcube for Jupyter significantly reduces data processing and visualization times compared to existing tools, facilitating real-time data exploration.",
  "figs": [
   [
    "2025-jupyter-2.webp",
    720,
    697,
    1
   ],
   [
    "2025-jupyter-3.webp",
    720,
    206,
    1
   ]
  ]
 },
 "https://doi.org/10.1038/s41597-025-04447-5": {
  "abstract": "With climate extremes’ rising frequency and intensity, robust analytical tools are crucial to predict their impacts on terrestrial ecosystems. Machine learning techniques show promise but require well-structured, high-quality, and curated analysis-ready datasets. Earth observation datasets comprehensively monitor ecosystem dynamics and responses to climatic extremes, yet the data complexity can challenge the effectiveness of machine learning models. Despite recent progress in deep learning to ecosystem monitoring, there is a need for datasets specifically designed to analyse compound heatwave and drought extreme impact. Here, we introduce the DeepExtremeCubes database, tailored to map around these extremes, focusing on persistent natural vegetation. It comprises over 40,000 globally sampled small data cubes (i.e. minicubes), with a spatial coverage of 2.5 by 2.5 km. Each minicube includes (i) Sentinel-2 L2A images, (ii) ERA5-Land variables and generated extreme event cube covering 2016 to 2022, and (iii) ancillary land cover and topography maps. The paper aims to (1) streamline data accessibility, structuring, pre-processing, and enhance scientific reproducibility, and (2) facilitate biosphere dynamics forecasting in response to compound extremes.",
  "figs": [
   [
    "2025-dec-3.webp",
    720,
    220,
    1
   ],
   [
    "2025-dec-1.webp",
    720,
    484,
    0
   ],
   [
    "2025-dec-2.webp",
    720,
    344,
    0
   ],
   [
    "2025-dec-4.webp",
    720,
    466,
    0
   ],
   [
    "2025-dec-5.webp",
    720,
    347,
    0
   ]
  ]
 },
 "https://doi.org/10.1017/eds.2024.22": {
  "abstract": "Recent advancements in Earth system science have been marked by the exponential increase in the availability of diverse, multivariate datasets characterised by moderate to high spatio-temporal resolutions. Earth System Data Cubes (ESDCs) have emerged as one suitable solution for transforming this flood of data into a simple yet robust data structure. ESDCs achieve this by organising data into an analysis-ready format aligned with a spatio-temporal grid, facilitating user-friendly analysis and diminishing the need for extensive technical data processing knowledge. Despite these significant benefits, the completion of the entire ESDC life cycle remains a challenging task. Obstacles are not only of a technical nature but also relate to domain-specific problems in Earth system research. There exist barriers to realising the full potential of data collections in light of novel cloud-based technologies, particularly in curating data tailored for specific application domains. These include transforming data to conform to a spatio-temporal grid with minimum distortions and managing complexities such as spatio-temporal autocorrelation issues. Addressing these challenges is pivotal for the effective application of Artificial Intelligence (AI) approaches. Furthermore, adhering to open science principles for data dissemination, reproducibility, visualisation, and reuse is crucial for fostering sustainable research. Overcoming these challenges offers a substantial opportunity to advance data-driven Earth system research, unlocking the full potential of an integrated, multidimensional view of Earth system processes. This is particularly true when such research is coupled with innovative research paradigms and technological progress.",
  "figs": [
   [
    "2024-avenues-5.webp",
    720,
    356,
    1
   ],
   [
    "2024-avenues-1.webp",
    720,
    340,
    0
   ],
   [
    "2024-avenues-2.webp",
    720,
    644,
    0
   ],
   [
    "2024-avenues-3.webp",
    720,
    678,
    0
   ],
   [
    "2024-avenues-4.webp",
    720,
    565,
    0
   ]
  ]
 },
 "https://doi.org/10.1109/IGARSS53475.2024.10640742": {
  "abstract": "Advancements in Earth system science have seen a surge in diverse datasets. Earth System Data Cubes (ESDCs) have been introduced to efficiently handle this influx of high-dimensional data. ESDCs offer a structured, intuitive framework for data analysis, organising information within spatio-temporal grids. The structured nature of ESDCs unlocks significant opportunities for Artificial Intelligence (AI) applications. By providing well-organised data, ESDCs are ideally suited for a wide range of sophisticated AI-driven tasks. An automated framework for creating AI-focused ESDCs with minimal user input could significantly accelerate the generation of task-specific training data. Here we introduce cubo, an open-source Python tool designed for easy generation of AI-focused ESDCs. Utilising collections in SpatioTemporal Asset Catalogs (STAC) that are stored as Cloud Optimised GeoTIFFs (COGs), cubo efficiently creates ESDCs, requiring only central coordinates, spatial resolution, edge size, and time range.",
  "figs": [
   [
    "2024-ondemand-2.webp",
    720,
    288,
    1
   ],
   [
    "2024-ondemand-1.webp",
    720,
    283,
    0
   ],
   [
    "2024-ondemand-3.webp",
    720,
    389,
    0
   ],
   [
    "2024-ondemand-4.webp",
    617,
    720,
    0
   ]
  ]
 },
 "https://doi.org/10.1109/MCG.2023.3321989": {
  "abstract": "Many subsystems of Earth are constantly monitored in space and time and undergo continuous anthropogenic interventions. However, research into this transformation remains largely inaccessible to the public due to the complexity of the Big Data generated by models and Earth observation. To overcome this barrier, we present the Leipzig Explorer of Earth Data Cubes (lexcube.org), an interactive Earth data visualization that allows users to explore terabyte-scale datasets with minimal latency through space, time, variables, and model variants. With over 2800 users and 163,000 API requests since its public release in May 2022, lexcube.org is a novel interactive data cube visualization that embraces the concept of “data cubes,” enabling an equal treatment of space and time. We expect this development to be particularly relevant for the emerging exascale Digital Twins of Earth, as interactive visualizations in real-time could remove access barriers and help democratize Earth system sciences.",
  "figs": [
   [
    "2024-lexcube-1.webp",
    720,
    255,
    1
   ],
   [
    "2024-lexcube-6.webp",
    720,
    640,
    1
   ],
   [
    "2024-lexcube-2.webp",
    720,
    422,
    0
   ],
   [
    "2024-lexcube-5.webp",
    720,
    414,
    0
   ],
   [
    "2024-lexcube-3.webp",
    720,
    212,
    1
   ]
  ]
 },
 "https://doi.org/10.1038/s41597-023-02096-0": {
  "abstract": "Spectral Indices derived from multispectral remote sensing products are extensively used to monitor Earth system dynamics (e.g. vegetation dynamics, water bodies, fire regimes). The rapid increase of proposed spectral indices led to a high demand for catalogues of spectral indices and tools for their computation. However, most of these resources are either closed-source, outdated, unconnected to a catalogue or lacking a common Application Programming Interface (API). Here we present “Awesome Spectral Indices” (ASI), a standardized catalogue of spectral indices for Earth system research. ASI provides a comprehensive machine readable catalogue of spectral indices, which is linked to a Python library. ASI delivers a broad set of attributes for each spectral index, including names, formulas, and source references. The catalogue can be extended by the user community, ensuring that ASI remains current and enabling a wider range of scientific applications. Furthermore, the Python library enables the application of the catalogue to real-world data and thereby facilitates the efficient use of remote sensing resources in multiple Earth system domains.",
  "figs": [
   [
    "2023-indices-3.webp",
    720,
    543,
    1
   ],
   [
    "2023-indices-2.webp",
    423,
    720,
    0
   ],
   [
    "2023-indices-1.webp",
    720,
    474,
    0
   ]
  ]
 },
 "https://doi.org/10.1007/978-3-030-94893-1_5": {
  "abstract": "Acquisition and consumption of visual media such as digital image and videos is becoming one of the most important forms of modern communication. However, since the creation and sharing of images is increasing exponentially, images as a media form suffer from being devalued, as the quality of single images are getting less and less important, and the frequency of the shared content turns to be the focus. In this work, an interactive system which allows users to interact with volatile and diverting artwork based on their eye movement only is presented. The system uses real-time image-abstraction techniques to create an artwork unique to each situation. It supports multiple, distinct interaction modes, which share common design principles, enabling users to experience game-like interactions focusing on eye-movement and the diverting image content itself. This approach hints at possible future research in the field of relaxation exercises and casual art consumption and creation.",
  "figs": [
   [
    "2022-eye-1.webp",
    497,
    435,
    0
   ],
   [
    "2022-eye-5.webp",
    720,
    503,
    0
   ],
   [
    "2022-eye-2.webp",
    720,
    171,
    1
   ],
   [
    "2022-eye-3.webp",
    720,
    171,
    1
   ],
   [
    "2022-eye-4.webp",
    720,
    171,
    1
   ],
   [
    "2022-eye-6.webp",
    720,
    235,
    1
   ]
  ]
 },
 "https://iris.unimore.it/retrieve/handle/11380/1212419/314642/2020_ICPR_A_Heuristic_Based_Decision_Tree_for_Connected_Components_Labeling_of_3D_Volumes.pdf": {
  "abstract": "Connected Components Labeling represents a fundamental step for many Computer Vision and Image Processing pipelines. Since the first appearance of the task in the sixties, many algorithmic solutions to optimize the computational load needed to label an image have been proposed. Among them, block-based scan approaches and decision trees revealed to be some of the most valuable strategies. However, due to the cost of the manual construction of optimal decision trees and the computational limitations of automatic strategies employed in the past, the application of blocks and decision trees has been restricted to small masks, and thus to 2D algorithms. With this paper we present a novel heuristic algorithm based on decision tree learning methodology, called Entropy Partitioning Decision Tree (EPDT). It allows to compute near-optimal decision trees for large scan masks. Experimental results demonstrate that algorithms based on the generated decision trees outperform state-of-the-art competitors.",
  "figs": [
   [
    "2021-ccl-3.webp",
    330,
    720,
    0
   ],
   [
    "2021-ccl-1.webp",
    720,
    503,
    0
   ],
   [
    "2021-ccl-2.webp",
    720,
    360,
    0
   ]
  ]
 },
 "https://doi.org/10.5220/0010267601120122": {
  "abstract": "Software visualization techniques provide effective means for program comprehension tasks as they allow developers to interactively explore large code bases. A frequently encountered task during software development is the detection of source code files of similar semantic. To assist this task we present Software Forest , a novel 2.5D software visualization that enables interactive exploration of semantic similarities within a software system, illustrated as a forest. The underlying layout results from the analysis of the vocabulary of the software documents using Latent Dirichlet Allocation and Multidimensional Scaling and therefore reflects the semantic similarity between source code files. By mapping properties of a software entity, e.g., size metrics or trend data, to visual variables encoded by various, figurative tree meshes, aspects of a software system can be displayed. This concept is complemented with implementation details as well as a discussion on applications.",
  "figs": [
   [
    "2021-forest-1.webp",
    720,
    208,
    1
   ],
   [
    "2021-forest-4.webp",
    720,
    177,
    1
   ],
   [
    "2021-forest-2.webp",
    720,
    545,
    0
   ],
   [
    "2021-forest-3.webp",
    720,
    281,
    0
   ],
   [
    "2021-forest-5.webp",
    720,
    414,
    0
   ],
   [
    "2021-forest-6.webp",
    720,
    414,
    0
   ]
  ]
 },
 "https://doi.org/10.5220/0008964500250034": {
  "abstract": "With the spread of smart phones capable of taking high-resolution photos and the development of high-speed mobile data infrastructure, digital visual media is becoming one of the most important forms of modern communication. With this development, however, also comes a devaluation of images as a media form with the focus becoming the frequency at which visual content is generated instead of the quality of the content. In this work, an interactive system using image-abstraction techniques and an eye tracking sensor is presented, which allows users to experience diverting and dynamic artworks that react to their eye movement. The underlying modular architecture enables a variety of different interaction techniques that share common design principles, making the interface as intuitive as possible. The resulting experience allows users to experience a game-like interaction in which they aim for a reward, the artwork, while being held under constraints, e.g., not blinking. The conscious eye movements that are required by some interaction techniques hint an interesting, possible future extension for this work into the field of relaxation exercises and concentration training.",
  "figs": [
   [
    "2020-eye-1.webp",
    720,
    480,
    1
   ],
   [
    "2020-eye-2.webp",
    720,
    275,
    1
   ],
   [
    "2020-eye-3.webp",
    720,
    298,
    1
   ],
   [
    "2020-eye-4.webp",
    720,
    254,
    1
   ]
  ]
 },
 "https://www.researchgate.net/publication/325415513_Service-based_Processing_and_Provisioning_of_Image-Abstraction_Techniques": {
  "abstract": "Digital images and image streams represent two major categories of media captured, delivered, and shared on the Web. Techniques for their analysis, classification, and processing are fundamental building blocks in today’s digital media applications ranging from mobile image transformation apps to professional digital production suites. To efficiently process such digital media (1) independent of hardware requirements, (2) at different data complexity scales, while (3) yielding high-quality results, poses several challenges for software frameworks and hardware systems, in particular for mobile devices. With respect to these aspects, using service-based architectures is a common approach to strive for. However, unlike geodata, there is currently no standard approach for service definition, implementation, and orchestration in the domain of digital images and videos. This paper presents an approach for service-based image-processing and provisioning of processing techniques by the example of image-abstraction techniques. The generality and feasibility of the proposed system is demonstrated by different client applications that have been implemented for the Android operating system, for Google’s G-Suite Software-as-a-Service infrastructure, as well as for desktop systems. The performance of the system is discussed at the example of complex, resource-intensive image-abstraction techniques, such as watercolor rendering.",
  "figs": [
   [
    "2018-service-1.webp",
    720,
    203,
    1
   ],
   [
    "2018-service-2.webp",
    720,
    519,
    1
   ],
   [
    "2018-service-3.webp",
    720,
    472,
    0
   ],
   [
    "2018-service-4.webp",
    720,
    516,
    0
   ],
   [
    "2018-service-5.webp",
    720,
    205,
    0
   ]
  ]
 },
 "https://doi.org/10.1145/3132787.3139208": {
  "abstract": "With the continuous advances of mobile graphics hardware, high-quality image stylization is becoming feasible and increasingly used in casual creativity apps. The creative expression facilitated by these mobile apps, however, is typically limited with respect to the usage and application of pre-defined visual styles, which ultimately do not include their design and composition—an inherent requirement of prosumers. We present ProsumerFX, a GPU-based app that enables to interactively design parameterizable image stylization components on-device by reusing building blocks. Furthermore, the presentation of the effects can be customized by modifying the icons, names, and order of parameters and presets. Thereby, the customized visual styles are defined as platform-independent effects and can be shared with other users via a web-based platform and database. Together with the presented mobile app, this system approach supports collaborative works for designing visual styles, including their rapid prototyping, A/B testing, publishing, and distribution. Thus, it satisfies the needs for creative expression of both professionals as well as the general public.",
  "figs": [
   [
    "2017-prosumer-1.webp",
    720,
    228,
    1
   ],
   [
    "2017-prosumer-2.webp",
    720,
    151,
    1
   ],
   [
    "2017-prosumer-4.webp",
    720,
    214,
    1
   ],
   [
    "2017-prosumer-3.webp",
    720,
    449,
    0
   ],
   [
    "2017-prosumer-5.webp",
    720,
    283,
    0
   ]
  ]
 }
};
