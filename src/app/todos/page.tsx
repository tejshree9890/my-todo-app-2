"use client"; 

import React, { useState } from 'react';
import Image from 'next/image'; // ✅ Next.js image optimization

const Page = () => {
  const [todos, setTodos] = useState([
    {
      id: 1,
      name: 'Alper Kamu',
      role: 'UI Developer',
      desc: 'DIY tote bag drinking vinegar cronut adaptogen squid fanny pack vaporware.',
      img: 'https://cdn.pixabay.com/photo/2018/01/21/21/51/cube-3097626_960_720.jpg',
    },
    {
      id: 2,
      name: 'Holden Caulfield',
      role: 'Backend Developer',
      desc: 'Swag biodiesel disrupt retro fashion axe roof party.',
      img: 'https://picsum.photos/400/300',
    },
    {
      id: 3,
      name: 'Atticus Finch',
      role: 'Designer',
      desc: 'Pinterest kitsch keffiyeh neutra disrupt green juice.',
      img: 'https://fastly.picsum.photos/id/1018/400/300.jpg?hmac=ia2G_9l0hP4-__G9SGtm-oB8obLBzgA2FTo45jndKDo',
    },
    {
      id: 4,
      name: 'Henry Letham',
      role: 'Marketing',
      desc: 'Brunch artisan pabst, irony distillery kitsch neutra echo park.',
      img: 'https://cdn.pixabay.com/photo/2017/01/06/19/15/soap-bubble-1958650_960_720.jpg',
    },
  ]);

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-col text-center w-full mb-20">
          <h1 className="text-2xl font-medium title-font mb-4 text-gray-900">Your Todos</h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
            Your Todos will show up
          </p>
        </div>

        <div className="flex flex-wrap -m-4">
          {todos.map((todo) => (
            <div key={todo.id} className="p-4 lg:w-1/4 md:w-1/2">
              <div className="h-full flex flex-col items-center text-center border rounded-lg overflow-hidden relative">

                {/* Image with overlay container */}
                <div className="relative w-full h-56">
                  <Image
                    alt="team"
                    src={todo.img}
                    fill
                    className="object-cover object-center"
                  />
                  {/* Overlay desc on image */}
                  <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-60 text-white text-sm p-2">
                    {todo.desc}
                  </div>
                </div>

                {/* Text and Delete below image */}
                <div className="w-full bg-white p-4">
                  <h2 className="title-font font-medium text-lg text-gray-900">
                    {todo.name}
                  </h2>
                  <h3 className="text-gray-500 mb-3">{todo.role}</h3>

                  <span className="inline-flex">
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="text-gray-500 cursor-pointer"
                      title="Delete"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 30 30"
                        width="30px"
                        height="30px"
                      >
                        <path d="M14.984375 2.4863281A1.0001 1.0001 0 0014 3.5V4H8.5A1.0001 1.0001 0 007.4863281 5H6a1.0001 1.0001 0 100 2h18a1.0001 1.0001 0 100-2h-1.486328A1.0001 1.0001 0 0021.5 4H16V3.5A1.0001 1.0001 0 0014.984375 2.4863281zM6 9l1.7929688 15.234375C7.9109687 25.241375 8.7633438 26 9.7773438 26h10.4453122c1.014 0 1.865375-.758625 1.984375-1.765625L24 9H6z" />
                      </svg>
                    </button>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page;
