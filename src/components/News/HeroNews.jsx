import React from 'react';
import { Link } from 'react-router-dom';

function HeroNews({ title, breadcrumb = [] }) {
    return (
        <>
            <div className="appie-page-title-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="appie-page-title-item">
                                <h2 className="title">{title}</h2>
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb">
                                      {breadcrumb.map((value, index) => {
  const isLast = index === breadcrumb.length - 1;

  return (
    <li
      key={value.title}
      className={`breadcrumb-item ${isLast ? "active" : ""}`}
      aria-current={isLast ? "page" : undefined}
    >
      {isLast ? (
        value.title
      ) : (
        <Link to={value.link}>{value.title}</Link>
      )}
    </li>
  );
})}

                                    </ol>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default HeroNews;
