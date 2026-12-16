export const written = [
  {
    id: "13-wr-01",
    subtopicSlug: "13-1-characteristics-of-software-engineering",
    marks: 5,
    question:
      "Differentiate functional and non-functional requirements with one banking example each. Define reliability, availability and maintainability, and state the usual cohesion/coupling design goal.",
    modelAnswer:
      "A functional requirement states a service or behavior, such as transferring funds between eligible accounts. A non-functional requirement states a quality or constraint, such as completing 95% of balance requests within two seconds. Reliability concerns operation without failure for a stated period and conditions. Availability concerns readiness for use when needed. Maintainability concerns how effectively a system can be modified. A commonly recommended modular design goal is high cohesion within modules and low coupling between them.",
    rubric: [
      {
        criterion: "Distinguishes functional behavior from quality constraint",
        points: 1,
      },
      {
        criterion: "Suitable functional and non-functional examples",
        points: 1,
      },
      {
        criterion:
          "Accurate reliability, availability and maintainability definitions",
        points: 2,
      },
      { criterion: "High cohesion and low coupling", points: 1 },
    ],
  },
  {
    id: "13-wr-02",
    subtopicSlug: "13-3-requirement-engineering",
    marks: 5,
    question:
      "Outline requirement engineering from feasibility through validation. Include two elicitation methods, the role of an SRS and one use case model element.",
    modelAnswer:
      "A feasibility study assesses technical, economic, legal, operational and schedule viability. Elicitation discovers stakeholder needs through methods such as interviews, JAD workshops or prototyping. Analysis resolves conflicts, prioritizes needs and creates models. An SRS records requirements, interfaces and constraints for communication and verification. Validation checks that requirements reflect stakeholder needs and are clear, consistent, feasible and verifiable. In use case modeling, an actor is an external role or system that interacts with the system; a use case captures a goal.",
    rubric: [
      { criterion: "Feasibility and analysis phases", points: 1 },
      { criterion: "Two valid elicitation methods", points: 1 },
      { criterion: "SRS purpose", points: 1 },
      { criterion: "Validation purpose/quality criteria", points: 1 },
      { criterion: "Correct actor or use case definition", points: 1 },
    ],
  },
  {
    id: "13-wr-03",
    subtopicSlug: "13-4-software-testing",
    marks: 10,
    question:
      "Explain verification versus validation and static versus dynamic testing. For an integer field accepting 10–50 inclusive, identify equivalence classes and boundary tests. A flow graph has E=12, N=10, P=1; calculate cyclomatic complexity and explain its interpretation.",
    modelAnswer:
      "Verification checks whether work products conform to specified requirements; validation checks whether the product meets stakeholder needs. Static testing examines artifacts without executing software; dynamic testing executes it. Equivalence classes are valid 10–50, invalid below 10, and invalid above 50. Boundary tests include 9, 10, 11, 49, 50 and 51. Cyclomatic complexity V(G)=E−N+2P=12−10+2=4. It estimates four linearly independent paths for a connected control-flow graph and helps guide path-oriented testing; it does not guarantee all paths are feasible.",
    rubric: [
      { criterion: "Verification and validation distinction", points: 2 },
      { criterion: "Static and dynamic testing distinction", points: 1 },
      { criterion: "Three correct equivalence classes", points: 2 },
      { criterion: "Boundary values around both limits", points: 2 },
      { criterion: "Correct formula substitution and result 4", points: 2 },
      { criterion: "Interpretation and limitation", points: 1 },
    ],
  },
  {
    id: "13-wr-04",
    subtopicSlug: "13-5-design-pattern",
    marks: 10,
    question:
      "Classify UML structural and behavioral diagrams, and explain six GoF patterns from at least two pattern families. Distinguish MVC from the GoF catalog.",
    modelAnswer:
      "Structural UML diagrams include class, object, component and deployment diagrams. Behavioral diagrams include use case, sequence, activity and state machine diagrams. Creational patterns include Factory Method (delegates creation), Abstract Factory (creates related product families), Builder (constructs complex objects stepwise), and Singleton (one managed instance). Structural patterns include Adapter (interface translation), Decorator (wraps to add responsibilities), Facade (simplifies subsystem access), and Proxy (controls access). Behavioral patterns include Observer (notifies dependents), Strategy (interchangeable algorithms), and Command (request object). MVC separates model, view and controller responsibilities and is an architectural pattern, rather than one of the original GoF patterns.",
    rubric: [
      {
        criterion: "Correct structural diagram classification with examples",
        points: 2,
      },
      {
        criterion: "Correct behavioral diagram classification with examples",
        points: 2,
      },
      {
        criterion:
          "Six accurate pattern explanations across two or more families",
        points: 3,
      },
      { criterion: "Accurate examples/use contexts for patterns", points: 2 },
      { criterion: "MVC classification distinction", points: 1 },
    ],
  },
];
