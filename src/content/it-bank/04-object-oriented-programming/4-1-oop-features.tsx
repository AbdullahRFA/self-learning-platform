import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function OopFeaturesLesson() {
  return <TopicLesson
    title="OOP Features"
    definition="Object-oriented programming models a system as objects that combine state and behavior. A class defines an object's structure; an object is an instance of that class."
    concept={<>
      <p><strong>Encapsulation</strong> bundles state and methods and controls access: private members are available inside the class, protected members also to derived classes, and public members form the interface. Getters and setters expose validated access. <strong>Abstraction</strong> exposes essential operations while hiding implementation; abstract classes may hold state and implementation, while interfaces specify a contract.</p>
      <p><strong>Inheritance</strong> derives a class from another. Single: A→B; multilevel: A→B→C; hierarchical: A→B and A→C; multiple: C derives from A and B; hybrid combines forms. Multiple inheritance can create the diamond A→B,C→D, giving D two A subobjects. C++ virtual inheritance makes B and C share one A virtual base; the most-derived class initializes it.</p>
      <p><strong>Polymorphism</strong> means one interface can have different implementations. Compile-time polymorphism includes function and operator overloading. Runtime polymorphism uses overriding through a virtual method in C++; a typical implementation uses a v-table of virtual-function entries and a v-pointer in a polymorphic object, though the C++ standard does not mandate that layout. Java instance methods dispatch dynamically; Java does not expose C++-style operator overloading.</p>
      <p>Constructors initialize objects (default, parameterized, and C++ copy constructor). A shallow copy duplicates pointer values; a deep copy duplicates owned data. A polymorphic C++ base needs a virtual destructor when deleted through a base pointer. <code>this</code> refers to the current object. Static members belong to the class, not each instance; static methods have no <code>this</code>. A C++ friend function/class receives private access but is not a member.</p>
    </>}
    headers={["Feature", "Meaning", "Typical mechanism"]}
    rows={[["Encapsulation", "Protect and validate state", "Access control; getters/setters"], ["Abstraction", "Expose essential contract", "Abstract class / interface"], ["Inheritance", "Reuse and specialize behavior", "Base and derived classes"], ["Static polymorphism", "Select during compilation", "Overload resolution"], ["Dynamic polymorphism", "Select from runtime type", "Override + virtual dispatch"]]}
    diagramTitle="Class hierarchy and virtual dispatch"
    diagram={[{description:"Base and derived classes",content:<p>Account (abstract) → SavingsAccount. The derived object is used through an Account reference.</p>},{description:"Call dispatch",content:<p>Call account.type(); virtual dispatch selects SavingsAccount.type() from the runtime object.</p>},{description:"Diamond inheritance",content:<p>Root → Left and Right → Leaf. Without virtual inheritance Leaf contains two Root subobjects; virtual inheritance shares one.</p>}]}
    problem="A base pointer refers to a derived object. A virtual function is overridden in the derived class. Which implementation runs, and why?"
    steps={["The pointer's static type controls which members are accessible and overload resolution.","The object's dynamic type is Derived.","Because the selected base function is virtual, runtime dispatch calls Derived's override."]}
    answer="The derived override runs. A non-virtual base function call would be selected using the pointer's static type."
    code={`#include <iostream>\nclass Base { public: virtual void show() const { std::cout << "Base\\n"; } virtual ~Base() = default; };\nclass Derived : public Base { public: void show() const override { std::cout << "Derived\\n"; } };\nint main() { Derived object; Base* p = &object; p->show(); } // C++17: Derived`}
    codeLanguage="cpp"
    cards={[{front:"What is the diamond problem?",back:"A derived class inherits the same base through two paths, potentially containing two base subobjects; C++ virtual inheritance shares one virtual base."},{front:"How do overloading and overriding differ?",back:"Overloading uses the same name with different parameter lists; overriding replaces a virtual/inherited method implementation with a compatible signature."},{front:"When should a C++ destructor be virtual?",back:"When objects may be destroyed through a base-class pointer."}]}
    tip="Do not treat v-table layout as a language guarantee; it is a common implementation model."
  />;
}
