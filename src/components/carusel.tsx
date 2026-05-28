import { MOVIES } from "../lib/data";
import "./carusel.css";
import { useIsMobile } from "../hooks/useMediaQuery";
import { useEffect, useState, useRef } from "react";

export const Carusel = () => {
  const quadrupleMovies = [...MOVIES, ...MOVIES, ...MOVIES, ...MOVIES];
  const isMobile = useIsMobile();
  
  const [scrollPos1, setScrollPos1] = useState(0);
  const [scrollPos2, setScrollPos2] = useState(0);
  const [scrollPos3, setScrollPos3] = useState(0);
  const [scrollPos4, setScrollPos4] = useState(0);
  
  const lastTimeRef = useRef<number>(0);
  
  // Скорости для каждой колонки
  const speed1 = 0.008;
  const speed2 = 0.014;
  const speed3 = 0.011;
  const speed4 = 0.017;

  useEffect(() => {
    let requestId: number;
    
    const animate = (currentTime: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = currentTime;
        requestId = requestAnimationFrame(animate);
        return;
      }
      
      const delta = Math.min(100, currentTime - lastTimeRef.current);
      lastTimeRef.current = currentTime;
      
      const itemHeight = 220;
      const maxScroll = quadrupleMovies.length * itemHeight;
      
      setScrollPos1((prev) => {
        let newPos = prev + speed1 * delta;
        if (newPos >= maxScroll) newPos = newPos - maxScroll;
        return newPos;
      });
      
      setScrollPos2((prev) => {
        let newPos = prev + speed2 * delta;
        if (newPos >= maxScroll) newPos = newPos - maxScroll;
        return newPos;
      });
      
      setScrollPos3((prev) => {
        let newPos = prev + speed3 * delta;
        if (newPos >= maxScroll) newPos = newPos - maxScroll;
        return newPos;
      });
      
      setScrollPos4((prev) => {
        let newPos = prev + speed4 * delta;
        if (newPos >= maxScroll) newPos = newPos - maxScroll;
        return newPos;
      });
      
      requestId = requestAnimationFrame(animate);
    };
    
    requestId = requestAnimationFrame(animate);
    
    return () => {
      if (requestId) cancelAnimationFrame(requestId);
      lastTimeRef.current = 0;
    };
  }, [quadrupleMovies.length]);

  // Мобильная версия (2 колонки)
  if (isMobile) {
    return (
      <div
        style={{
          overflow: "hidden",
          height: "100dvh",
          width: "100%",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: -10,
          opacity: 0.5,
        }}
        className="d-flex flex-row blur-home"
      >
        {/* Колонка 1 */}
        <div
          style={{
            transform: `translateY(-${scrollPos1}px)`,
            transition: "transform 0.016s linear",
            width: "50%",
            margin: 0,
            padding: 0,
          }}
          className="d-flex flex-column align-items-stretch"
        >
          {quadrupleMovies.map((m, i) => (
            <div
              key={`${m.id}-${i}-col1`}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                margin: 0,
                padding: "2px 0",
              }}
            >
              <img
                src={m.imagePath}
                alt={m.name}
                style={{ 
                  width: "100%",
                  height: "auto",
                  borderRadius: "0px", 
                  objectFit: "cover",
                }}
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/id/100/200/300";
                }}
              />
            </div>
          ))}
        </div>
        
        {/* Колонка 2 */}
        <div
          style={{
            transform: `translateY(-${scrollPos2 + 110}px)`,
            transition: "transform 0.016s linear",
            width: "50%",
            margin: 0,
            padding: 0,
          }}
          className="d-flex flex-column align-items-stretch"
        >
          {quadrupleMovies.map((m, i) => (
            <div
              key={`${m.id}-${i}-col2`}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                margin: 0,
                padding: "2px 0",
              }}
            >
              <img
                src={m.imagePath}
                alt={m.name}
                style={{ 
                  width: "100%",
                  height: "auto",
                  borderRadius: "0px", 
                  objectFit: "cover",
                }}
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/id/100/200/300";
                }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Десктоп версия (4 колонки) - без отступов
  return (
    <div
      style={{
        overflow: "hidden",
        height: "100dvh",
        width: "100%",
        position: "fixed",
        top: 0,
        left: 375,
        zIndex: -10,
        opacity: 0.5,
      }}
      className="d-flex flex-row blur-home"
    >
      {/* Колонка 1 */}
      <div
        style={{
          transform: `translateY(-${scrollPos1}px)`,
          transition: "transform 0.016s linear",
          width: "15%",
          margin: 0,
          padding: 0,
        }}
        className="d-flex flex-column align-items-stretch"
      >
        {quadrupleMovies.map((m, i) => (
          <div
            key={`${m.id}-${i}-col1`}
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              margin: 0,
              padding: "1px 0",
            }}
          >
            <img
              src={m.imagePath}
              alt={m.name}
              style={{ 
                width: "100%",
                height: "auto",
                borderRadius: "0px", 
                objectFit: "cover",
                transition: "transform 0.2s ease, opacity 0.2s ease"
              }}
              className="carusel-img"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/id/100/200/300";
              }}
            />
          </div>
        ))}
      </div>
      
      {/* Колонка 2 */}
      <div
        style={{
          transform: `translateY(-${scrollPos2}px)`,
          transition: "transform 0.016s linear",
          width: "15%",
          margin: 0,
          padding: 0,
        }}
        className="d-flex flex-column align-items-stretch"
      >
        {quadrupleMovies.map((m, i) => (
          <div
            key={`${m.id}-${i}-col2`}
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              margin: 0,
              padding: "1px 0",
            }}
          >
            <img
              src={m.imagePath}
              alt={m.name}
              style={{ 
                width: "100%",
                height: "auto",
                borderRadius: "0px", 
                objectFit: "cover",
                transition: "transform 0.2s ease, opacity 0.2s ease"
              }}
              className="carusel-img"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/id/100/200/300";
              }}
            />
          </div>
        ))}
      </div>
      
      {/* Колонка 3 */}
      <div
        style={{
          transform: `translateY(-${scrollPos3}px)`,
          transition: "transform 0.016s linear",
          width: "15%",
          margin: 0,
          padding: 0,
        }}
        className="d-flex flex-column align-items-stretch"
      >
        {quadrupleMovies.map((m, i) => (
          <div
            key={`${m.id}-${i}-col3`}
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              margin: 0,
              padding: "1px 0",
            }}
          >
            <img
              src={m.imagePath}
              alt={m.name}
              style={{ 
                width: "100%",
                height: "auto",
                borderRadius: "0px", 
                objectFit: "cover",
                transition: "transform 0.2s ease, opacity 0.2s ease"
              }}
              className="carusel-img"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/id/100/200/300";
              }}
            />
          </div>
        ))}
      </div>
      
      {/* Колонка 4 */}
      <div
        style={{
          transform: `translateY(-${scrollPos4}px)`,
          transition: "transform 0.016s linear",
          width: "15%",
          margin: 0,
          padding: 0,
        }}
        className="d-flex flex-column align-items-stretch"
      >
        {quadrupleMovies.map((m, i) => (
          <div
            key={`${m.id}-${i}-col4`}
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              margin: 0,
              padding: "1px 0",
            }}
          >
            <img
              src={m.imagePath}
              alt={m.name}
              style={{ 
                width: "100%",
                height: "auto",
                borderRadius: "0px", 
                objectFit: "cover",
                transition: "transform 0.2s ease, opacity 0.2s ease"
              }}
              className="carusel-img"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/id/100/200/300";
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};