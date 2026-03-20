import React from 'react';

const Link = ({item}) => {

    return (
        <div>
            <li>
                <a className={`hover:text-red-500 ${item.name == "Home" && "text-red-600"}`} href="">{item.name}</a>
            </li>
        </div>
    );
};

export default Link;