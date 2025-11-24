import { useState } from "react"
import rose from '../assets/images/rose1.jpg'
import rose1 from '../assets/images/rose2.jpg'
import lotus from '../assets/images/lotus1.jpg'
import lotus1 from '../assets/images/lotus2.jpg'
import jasmine from '../assets/images/jasmine.jpg'
import jasmine1 from '../assets/images/jasmine2.jpg'

export const StateProcess = () => {

    const [firstName, setFirstName] = useState("Sivakumar");
    const [lastName, setLastName] = useState("P");
    const [city, setCity] = useState("Kanchipuram");
    const [course, setCourse] = useState("B.Sc., Biotechnology");
    const [college, setCollege] = useState("Apollo");
    const [nagar, setNagar] = useState("Poonamallee");

    const [age, setAge] = useState(21)
    const [mark1, setMark1] = useState(90)
    const [mark2, setMark2] = useState(95)
    const [mark3, setMark3] = useState(97)

    const [value, setValue] = useState(null);

    const [isActive, setIsActive] = useState(true);
    const [show, setShow] = useState(false);

    const handleShow = () => {
        setShow(true);
    };

    const [fruits, setFruits] = useState(["Apple", "Banana"]);

    const addFruit = () => {
        setFruits([...fruits, "Mango"]);
    }

    const [student, setStudent] = useState({
        name: "Siva",
        age: 21,
        dept: "Biotech",
    });

    const [course1, setCourse1] = useState({
        courseName: "React JS",
        duration: "6 months",
        fees: 40000,
    });

    const [profile, setProfile] = useState({
        username: "siva12345",
        email: "siva@example.com",
        verified: "true",
    });


    const UpdatetheObject = () => {
        setStudent({ name: "siva" });
        setCourse1({ fees: 20000 });
        setProfile({ verified: "false" });
    };
    const [users, setUsers] = useState([
        { name: "Rose", img: rose },
        { name: "Lotus", img: lotus },
        { name: "Jasmine", img: jasmine }


    ]);

    const UpdateArrayofObject = () => {
        setUsers([{ name: "Rose1", img: rose1 },
        { name: "Lotus1", img: lotus1 },
        { name: "Jasmine1", img: jasmine1 }])
    }




    const UpdatetheString = () => {

        setFirstName("Abdul")
        setLastName("S")
        setCity("Sriperumbudur")
        setCourse("Biotech")
        setCollege("Apollo")
        setNagar("Poonamallee")



    }

    const UpdatetheNumbers = () => {
        setAge(21)
        setMark1(98)
        setMark2(96)
        setMark3(94)

    }

    const defaultValue = value ?? "No value present ";

    const updateValue = () => {
        setValue("Now value is updated!");
    };




    return (
        <>
            <div>
                <h1 className="flex justify-center items-center m-2 text-3xl font-bold bg-linear-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg shadow-lg">State Management</h1>

                <div className="bg-linear-to-r from-pink-500 to-rose-500 flex justify-center items-center gap-2 flex-col p-7 rounded-lg m-3 shadow-xl">
                    <div className="bg-white w-75 h-70 flex justify-center items-center flex-col p-2 gap-2 rounded-lg shadow-md border border-gray-200 ">
                        <h2 className="text-xl font-semibold text-gray-800"> Strings</h2>
                        <p className="text-gray-700"> String 1 - {firstName}</p>
                        <p className="text-gray-700"> String 2 - {lastName}</p>
                        <p className="text-gray-700"> String 3 - {city}</p>
                        <p className="text-gray-700"> String 4 - {course}</p>
                        <p className="text-gray-700"> String 5 - {college}</p>
                        <p className="text-gray-700"> String 6 - {nagar}</p>
                        <button className="bg-linear-to-r from-purple-600 to-pink-600 text-white p-2 rounded-lg w-50 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-semibold shadow-md" onClick={UpdatetheString}>Click

                        </button>

                    </div>
                </div>

                <div className="bg-linear-to-r from-purple-500 to-indigo-600 flex justify-center items-center gap-2 flex-col p-5 rounded-lg m-3 shadow-xl">
                    <div className="bg-white w-75 h-70 flex justify-center items-center flex-col p-2 gap-2 rounded-lg shadow-md border border-gray-200" >


                        <h2 className="text-xl font-semibold text-gray-800">Numbers</h2>
                        <p className="text-gray-700">Numbers 1 - {age}</p>
                        <p className="text-gray-700">Numbers 2 - {mark1}</p>
                        <p className="text-gray-700">Numbers 3 - {mark2}</p>
                        <p className="text-gray-700">Numbers 4 - {mark3}</p>
                        <button className="bg-linear-to-r from-purple-600 to-indigo-600 text-white p-2 rounded-lg w-50 hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-md" onClick={UpdatetheNumbers}>Click</button>
                    </div>
                </div>

                <div className="bg-linear-to-r from-amber-400 to-orange-500 flex justify-center items-center gap-2 flex-col p-5 rounded-lg m-3 shadow-xl">
                    <div className="bg-white w-75 h-70 flex justify-center items-center flex-col p-2 gap-2 rounded-lg shadow-md border border-gray-200">

                        <h2 className="text-xl font-semibold text-gray-800">Null</h2>

                        <h2 className="text-gray-700">{defaultValue}</h2>

                        <button className="bg-linear-to-r from-amber-500 to-orange-500 text-white p-2 rounded-lg w-50 hover:from-amber-600 hover:to-orange-600 transition-all duration-300 font-semibold shadow-md"
                            onClick={updateValue}

                        >
                            click
                        </button>
                    </div>
                </div>
                <div className="bg-linear-to-r from-green-500 to-emerald-600 flex justify-center items-center gap-2 flex-col p-5 rounded-lg m-3 shadow-xl">
                    <div className="bg-white w-75 h-70 flex justify-center items-center flex-col p-2 gap-2 rounded-lg shadow-md border border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800">Boolean</h2>

                        {show && (
                            <h2 className="text-gray-700">{isActive ? "The Value is TRUE " : "The Value is FALSE "}</h2>
                        )}
                        <button className="bg-linear-to-r from-green-500 to-emerald-600 text-white p-2 rounded-lg w-50 hover:from-green-600 hover:to-emerald-700 transition-all duration-300 font-semibold shadow-md"
                            onClick={handleShow}>Show Boolean Value</button>

                    </div>
                </div>

                <div className="bg-linear-to-r from-blue-500 to-cyan-600 flex justify-center items-center gap-2 flex-col p-7 rounded-lg m-3 shadow-xl">
                    <div className="bg-white w-75 h-70 flex justify-center items-center flex-col p-2 gap-2 rounded-lg shadow-md border border-gray-200">
                        <h1 className="text-xl font-semibold text-gray-800">Array </h1>

                        {fruits.map((f, i) => (
                            <h3 key={i} className="text-gray-700">{f}</h3>
                        ))}

                        <button className="bg-linear-to-r from-blue-500 to-cyan-600 text-white p-2 rounded-lg w-50 hover:from-blue-600 hover:to-cyan-700 transition-all duration-300 font-semibold shadow-md" onClick={addFruit}>Click

                        </button>

                    </div>
                </div>
                <div className="bg-linear-to-r from-teal-500 to-green-600 flex justify-center items-center gap-2 flex-col p-7 rounded-lg m-3 shadow-xl">
                    <div className="bg-white w-75 h-70 flex justify-center items-center flex-col p-2 gap-2 rounded-lg shadow-md border border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800"> Object</h2>
                        <p className="text-gray-700"> {student.name}</p>
                        <p className="text-gray-700"> {course1.fees}</p>
                        <p className="text-gray-700"> {profile.verified}</p>

                        <button className="bg-linear-to-r from-teal-500 to-green-600 text-white p-2 rounded-lg w-50 hover:from-teal-600 hover:to-green-700 transition-all duration-300 font-semibold shadow-md" onClick={UpdatetheObject}>Click

                        </button>

                    </div>
                </div>

                <div className="bg-linear-to-r from-violet-500 to-purple-600 flex justify-center items-center gap-2 flex-col p-10 rounded-lg m-3 shadow-xl">
                    <div className="bg-white w-75 h-120 flex justify-center items-center flex-col p-2 gap-2 rounded-lg shadow-md border border-gray-200">

                        <h2 className="text-xl font-semibold text-gray-800">Array of Object</h2>

                        {users.map((item, index) => (
                            <div key={index} className="flex flex-col items-center">
                                <img src={item.img} width="120" className="rounded-lg mb-2 shadow-md" />
                                <h3 className="text-gray-700">{item.name}</h3>
                            </div>
                        ))}

                        <button className="bg-linear-to-r from-violet-500 to-purple-600 text-white p-2 rounded-lg w-50 hover:from-violet-600 hover:to-purple-700 transition-all duration-300 font-semibold shadow-md"
                            onClick={UpdateArrayofObject}>
                            Click
                        </button>

                    </div>
                </div>




            </div >

        </>
    )

}
export default StateProcess