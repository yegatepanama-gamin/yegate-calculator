// =============================================================================
// 📁 ARCHIVO: src/App.js
// 📍 UBICACIÓN: /yegate-calculator/src/App.js
// 🎯 PROPÓSITO: Componente principal con toda la lógica de la calculadora
// =============================================================================

import React, { useState, useEffect } from 'react';
import { Camera, MapPin, Share2, Heart, MessageCircle, Award, Star, Trophy, Target, Lock, Eye, Settings, Users, Download, User, LogIn } from 'lucide-react';

const YegatePointsCalculator = () => {
  // =================================================================
  // 🔧 ESTADOS PRINCIPALES
  // =================================================================
  
  // Estados para navegación y autenticación
  const [viewMode, setViewMode] = useState('user'); // 'admin' o 'user'
  const [selectedUser, setSelectedUser] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Estados para login de usuarios
  const [userLogin, setUserLogin] = useState('');
  const [loggedInUser, setLoggedInUser] = useState('');
  const [loginMethod, setLoginMethod] = useState('username'); // 'username' o 'code'
  const [accessCode, setAccessCode] = useState('');

  // =================================================================
  // 🗄️ BASE DE DATOS SIMULADA DE USUARIOS
  // =================================================================
  const [usersDatabase, setUsersDatabase] = useState({
    '@maria_explorer': {
      name: 'María González',
      accessCode: 'MEX2024',
      activities: {
        photoChallenge: 3,      // Reto Parador Fotográfico
        triviaCorrect: 8,       // Trivias respondidas correctamente
        placeVisited: 5,        // Lugares visitados
        storyShared: 12,        // Historias compartidas
        postLiked: 25,          // Posts con like
        commentMade: 15,        // Comentarios realizados
        legendRead: 4,          // Lunes de Leyenda completados
        characterLearned: 2     // Personajes históricos aprendidos
      }
    },
    '@carlos_panama': {
      name: 'Carlos Rodríguez',
      accessCode: 'CPR2024',
      activities: {
        photoChallenge: 1,
        triviaCorrect: 3,
        placeVisited: 2,
        storyShared: 5,
        postLiked: 8,
        commentMade: 4,
        legendRead: 1,
        characterLearned: 1
      }
    },
    '@ana_heritage': {
      name: 'Ana Morales',
      accessCode: 'AHM2024',
      activities: {
        photoChallenge: 5,
        triviaCorrect: 15,
        placeVisited: 8,
        storyShared: 20,
        postLiked: 40,
        commentMade: 25,
        legendRead: 6,
        characterLearned: 4
      }
    }
  });

  const [currentUserData, setCurrentUserData] = useState(null);

  // =================================================================
  // 🎯 SISTEMA DE PUNTOS YÉGATE
  // =================================================================
  const pointsSystem = {
    photoChallenge: { 
      points: 50, 
      label: 'Reto Parador Fotográfico', 
      icon: Camera,
      description: 'Visita lugares y toma la foto del reto semanal'
    },
    triviaCorrect: { 
      points: 20, 
      label: 'Trivia Cultural Correcta', 
      icon: Target,
      description: 'Responde correctamente las preguntas sobre Panamá'
    },
    placeVisited: { 
      points: 30, 
      label: 'Lugar Visitado', 
      icon: MapPin,
      description: 'Explora sitios históricos y culturales'
    },
    storyShared: { 
      points: 15, 
      label: 'Historia Compartida', 
      icon: Share2,
      description: 'Comparte contenido de Yégate en tu story'
    },
    postLiked: { 
      points: 5, 
      label: 'Publicación con Like', 
      icon: Heart,
      description: 'Da like a publicaciones de Yégate'
    },
    commentMade: { 
      points: 10, 
      label: 'Comentario Realizado', 
      icon: MessageCircle,
      description: 'Comenta en publicaciones con tu experiencia'
    },
    legendRead: { 
      points: 25, 
      label: 'Lunes de Leyenda Completado', 
      icon: Star,
      description: 'Lee y aprende leyendas panameñas'
    },
    characterLearned: { 
      points: 25, 
      label: 'Personaje Histórico Aprendido', 
      icon: Award,
      description: 'Conoce figuras importantes de la historia'
    }
  };

  // =================================================================
  // 🏆 SISTEMA DE NIVELES YÉGATE
  // =================================================================
  const levels = [
    { 
      name: 'Explorador Novato', 
      min: 0, 
      max: 100, 
      color: 'bg-green-500',
      description: 'Estás comenzando tu aventura cultural'
    },
    { 
      name: 'Aventurero Cultural', 
      min: 101, 
      max: 300, 
      color: 'bg-blue-500',
      description: 'Ya conoces algunos tesoros de Panamá'
    },
    { 
      name: 'Guardián del Patrimonio', 
      min: 301, 
      max: 600, 
      color: 'bg-purple-500',
      description: 'Proteges y compartes nuestra cultura'
    },
    { 
      name: 'Embajador Panameño', 
      min: 601, 
      max: 1000, 
      color: 'bg-orange-500',
      description: 'Representas lo mejor de nuestro país'
    },
    { 
      name: 'Maestro Yégate', 
      min: 1001, 
      max: Infinity, 
      color: 'bg-red-500',
      description: 'Has alcanzado el nivel máximo de sabiduría cultural'
    }
  ];

  // Estados para cálculos de puntos y niveles
  const [userPoints, setUserPoints] = useState(0);
  const [userLevel, setUserLevel] = useState('Explorador Novato');
  const [progress, setProgress] = useState(0);

  // =================================================================
  // 🔄 EFECTO PARA CALCULAR PUNTOS Y NIVELES
  // =================================================================
  useEffect(() => {
    if (currentUserData) {
      const activities = currentUserData.activities;
      
      // Calcular puntos totales
      const total = Object.keys(activities).reduce((sum, key) => {
        return sum + (activities[key] * pointsSystem[key].points);
      }, 0);
      setUserPoints(total);

      // Determinar nivel actual
      const currentLevel = levels.find(level => total >= level.min && total <= level.max);
      setUserLevel(currentLevel.name);

      // Calcular progreso hacia el siguiente nivel
      const nextLevel = levels.find(level => level.min > total);
      if (nextLevel) {
        const currentLevelMin = currentLevel.min;
        const nextLevelMin = nextLevel.min;
        const progressPercent = ((total - currentLevelMin) / (nextLevelMin - currentLevelMin)) * 100;
        setProgress(Math.min(progressPercent, 100));
      } else {
        setProgress(100); // Nivel máximo alcanzado
      }
    }
  }, [currentUserData]);

  // =================================================================
  // 🔐 FUNCIONES DE AUTENTICACIÓN
  // =================================================================
  
  // Login de usuarios normales
  const handleUserLogin = () => {
    if (loginMethod === 'username') {
      // Login por username de Instagram
      const username = userLogin.startsWith('@') ? userLogin : `@${userLogin}`;
      if (usersDatabase[username]) {
        setLoggedInUser(username);
        setCurrentUserData(usersDatabase[username]);
      } else {
        alert('Usuario no encontrado. Verifica tu username de Instagram.');
      }
    } else {
      // Login por código de acceso
      const userEntry = Object.entries(usersDatabase).find(([, userData]) => 
        userData.accessCode === accessCode.toUpperCase()
      );
      
      if (userEntry) {
        const [username, userData] = userEntry;
        setLoggedInUser(username);
        setCurrentUserData(userData);
      } else {
        alert('Código de acceso incorrecto.');
      }
    }
  };

  // Login de administrador
  const handleAdminLogin = () => {
    if (adminPassword === 'YegateAdmin2024') {
      setIsAuthenticated(true);
      setViewMode('admin');
    } else {
      alert('Contraseña incorrecta');
    }
  };

  // =================================================================
  // 👥 FUNCIONES DE GESTIÓN DE USUARIOS (ADMIN)
  // =================================================================
  
  // Actualizar actividades de usuario
  const updateUserActivity = (username, activity, increment) => {
    setUsersDatabase(prev => ({
      ...prev,
      [username]: {
        ...prev[username],
        activities: {
          ...prev[username].activities,
          [activity]: Math.max(0, prev[username].activities[activity] + increment)
        }
      }
    }));

    // Actualizar vista si es el usuario actualmente logueado
    if (loggedInUser === username) {
      setCurrentUserData(usersDatabase[username]);
    }
  };

  // Generar código de acceso único
  const generateAccessCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  // Agregar nuevo usuario
  const addNewUser = () => {
    const username = prompt('Ingresa el username del nuevo usuario (ej: @nuevo_usuario):');
    const name = prompt('Ingresa el nombre completo:');
    
    if (username && name && !usersDatabase[username]) {
      const newAccessCode = generateAccessCode();
      setUsersDatabase(prev => ({
        ...prev,
        [username]: {
          name: name,
          accessCode: newAccessCode,
          activities: {
            photoChallenge: 0,
            triviaCorrect: 0,
            placeVisited: 0,
            storyShared: 0,
            postLiked: 0,
            commentMade: 0,
            legendRead: 0,
            characterLearned: 0
          }
        }
      }));
      alert(`Usuario creado exitosamente!\nCódigo de acceso: ${newAccessCode}`);
    } else if (usersDatabase[username]) {
      alert('Este usuario ya existe.');
    }
  };

  // Exportar base de datos
  const exportData = () => {
    const dataStr = JSON.stringify(usersDatabase, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `yegate_users_backup_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  // =================================================================
  // 📱 FUNCIONES DE INTERACCIÓN SOCIAL
  // =================================================================
  
  // Compartir progreso en redes sociales
  const shareProgress = () => {
    const shareText = `🏆 Mi progreso en Yégate:\n\n🎯 ${userPoints} puntos\n🏅 Nivel: ${userLevel}\n\n¡Únete a explorar Panamá! 🇵🇦\n\n#Yegate #ExploraPanama #TurismoCultural #PatrimonioPanama`;
    
    // Usar Web Share API si está disponible (móviles)
    if (navigator.share) {
      navigator.share({
        title: 'Mi Progreso Yégate',
        text: shareText,
        url: window.location.href
      }).catch(err => console.log('Error sharing:', err));
    } else {
      // Fallback: copiar al portapapeles
      navigator.clipboard.writeText(shareText).then(() => {
        alert('¡Texto copiado al portapapeles! 📋\nPégalo en tu story de Instagram.');
      }).catch(() => {
        // Fallback si clipboard no funciona
        prompt('Copia este texto para tu story:', shareText);
      });
    }
  };

  // Cerrar sesión
  const logout = () => {
    setLoggedInUser('');
    setCurrentUserData(null);
    setUserLogin('');
    setAccessCode('');
  };

  // =================================================================
  // 🦋 COMPONENTE DEL LOGO YÉGATE
  // =================================================================
  const YegateLogo = ({ size = 'medium' }) => {
    const sizeClasses = {
      small: 'w-12 h-12',
      medium: 'w-16 h-16', 
      large: 'w-20 h-20'
    };
    
    const iconSizes = {
      small: 'w-8 h-8',
      medium: 'w-10 h-10',
      large: 'w-12 h-12'
    };

    return (
      <div className={`${sizeClasses[size]} relative`}>
        <div className="w-full h-full bg-teal-500 rounded-2xl flex items-center justify-center shadow-lg yegate-gradient">
          <svg viewBox="0 0 100 100" className={`${iconSizes[size]} text-white`}>
            {/* Alas de la mariposa */}
            <path 
              d="M20 50 Q30 20, 50 30 Q70 20, 80 50 Q70 80, 50 70 Q30 80, 20 50 Z" 
              fill="currentColor" 
              opacity="0.9"
            />
            <path 
              d="M35 45 Q40 35, 50 40 Q60 35, 65 45 Q60 55, 50 50 Q40 55, 35 45 Z" 
              fill="currentColor" 
              opacity="0.7"
            />
            {/* Cuerpo y antenas */}
            <line x1="50" y1="30" x2="50" y2="70" stroke="currentColor" strokeWidth="2"/>
            <line x1="48" y1="25" x2="52" y2="25" stroke="currentColor" strokeWidth="2"/>
            <line x1="48" y1="20" x2="52" y2="20" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
      </div>
    );
  };

  // =================================================================
  // 🖥️ VISTAS DE LA APLICACIÓN
  // =================================================================

  // Vista de Login para Usuarios
  if (viewMode === 'user' && !loggedInUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-6 yegate-shadow animate-fadeInUp">
          <div className="text-center mb-6">
            <YegateLogo size="large" />
            <h1 className="text-2xl font-bold text-teal-600 mb-2">Yégate</h1>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Mi Progreso Cultural</h2>
            <p className="text-gray-600">Ingresa tu información para ver tus puntos</p>
          </div>

          {/* Selector de método de login */}
          <div className="flex mb-4 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setLoginMethod('username')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                loginMethod === 'username' 
                  ? 'bg-white text-teal-600 shadow-sm' 
                  : 'text-gray-600'
              }`}
            >
              Username
            </button>
            <button
              onClick={() => setLoginMethod('code')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                loginMethod === 'code' 
                  ? 'bg-white text-teal-600 shadow-sm' 
                  : 'text-gray-600'
              }`}
            >
              Código
            </button>
          </div>
          
          <div className="space-y-4">
            {loginMethod === 'username' ? (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username de Instagram
                </label>
                <input
                  type="text"
                  placeholder="Ej: maria_explorer (sin @)"
                  value={userLogin}
                  onChange={(e) => setUserLogin(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  No incluyas el símbolo @
                </p>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Código de Acceso
                </label>
                <input
                  type="text"
                  placeholder="Ej: MEX2024"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-center font-mono text-lg"
                  maxLength={6}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Código proporcionado por el equipo Yégate
                </p>
              </div>
            )}
            
            <button
              onClick={handleUserLogin}
              className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              <LogIn size={20} />
              <span>Ver Mi Progreso</span>
            </button>

            <div className="text-center">
              <button
                onClick={() => setViewMode('admin')}
                className="text-sm text-gray-500 hover:text-gray-700 underline"
              >
                Acceso administrador
              </button>
            </div>
          </div>

          {/* Códigos de demostración */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">Códigos de Demostración:</h4>
            <div className="text-sm text-blue-700 space-y-1">
              <div>MEX2024 - María González</div>
              <div>CPR2024 - Carlos Rodríguez</div>
              <div>AHM2024 - Ana Morales</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Vista de Login para Admin
  if (viewMode === 'admin' && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-6 yegate-shadow">
          <div className="text-center mb-6">
            <YegateLogo size="large" />
            <h1 className="text-2xl font-bold text-teal-600 mb-2">Yégate</h1>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Panel de Administrador</h2>
            <p className="text-gray-600">Ingresa la contraseña para continuar</p>
          </div>
          
          <div className="space-y-4">
            <input
              type="password"
              placeholder="Contraseña de administrador"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            
            <div className="flex space-x-2">
              <button
                onClick={handleAdminLogin}
                className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Ingresar
              </button>
              <button
                onClick={() => setViewMode('user')}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Vista Usuario
              </button>
            </div>
            
            <div className="text-center text-sm text-gray-500 mt-4">
              Contraseña: YegateAdmin2024
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Variables para la vista principal
  const currentLevelData = levels.find(level => userPoints >= level.min && userPoints <= level.max);
  const nextLevel = levels.find(level => level.min > userPoints);

  // =================================================================
  // 📊 VISTA PRINCIPAL - DASHBOARD
  // =================================================================
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <YegateLogo size="medium" />
            <div className="ml-4 text-left">
              <h1 className="text-3xl font-bold text-teal-600">Yégate</h1>
              <h2 className="text-lg font-semibold text-gray-700">Calculadora de Puntos</h2>
            </div>
          </div>
          
          {/* User Info Bar */}
          <div className="bg-white rounded-lg p-4 mb-4 flex items-center justify-between yegate-shadow">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                <User className="text-teal-600" size={20} />
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-800">
                  {viewMode === 'user' ? currentUserData?.name : 'Administrador'}
                </div>
                <div className="text-sm text-gray-600">
                  {viewMode === 'user' ? loggedInUser : 'Gestión de usuarios'}
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              {viewMode === 'user' && (
                <button
                  onClick={logout}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors text-sm"
                >
                  Cerrar Sesión
                </button>
              )}
              
              {viewMode === 'user' && (
                <button
                  onClick={() => setViewMode('admin')}
                  className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors text-sm"
                >
                  Admin
                </button>
              )}
            </div>
          </div>

          {/* Panel de Control Admin */}
          {viewMode === 'admin' && (
            <div className="bg-orange-100 border border-orange-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-orange-800">Panel de Control</h3>
                <div className="flex space-x-2">
                  <button
                    onClick={addNewUser}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-semibold flex items-center space-x-1"
                  >
                    <Users size={14} />
                    <span>Nuevo Usuario</span>
                  </button>
                  <button
                    onClick={exportData}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm font-semibold flex items-center space-x-1"
                  >
                    <Download size={14} />
                    <span>Exportar</span>
                  </button>
                </div>
              </div>
              
              <select
                value={selectedUser}
                onChange={(e) => {
                  setSelectedUser(e.target.value);
                  setCurrentUserData(usersDatabase[e.target.value]);
                }}
                className="w-full p-2 border border-orange-300 rounded-lg bg-white"
              >
                <option value="">Seleccionar usuario para editar</option>
                {Object.keys(usersDatabase).map(username => (
                  <option key={username} value={username}>
                    {username} - {usersDatabase[username].name} (Código: {usersDatabase[username].accessCode})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Solo mostrar el resto si hay un usuario seleccionado */}
        {currentUserData && (
          <>
            {/* Points Display */}
            <div className="bg-white rounded-xl p-6 shadow-md mb-6 yegate-shadow">
              <div className="text-center">
                <div className="text-5xl font-bold text-teal-600 mb-2">{userPoints}</div>
                <div className="text-lg text-gray-600 mb-4">Puntos Totales</div>
                
                <div className="mb-4">
                  <div className="text-xl font-semibold text-gray-800 mb-2">{userLevel}</div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className={`h-4 rounded-full transition-all duration-500 ${currentLevelData?.color}`}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  {nextLevel && (
                    <div className="text-sm text-gray-600 mt-2">
                      {nextLevel.min - userPoints} puntos para {nextLevel.name}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Activities Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {Object.keys(pointsSystem).map((activity) => {
                const config = pointsSystem[activity];
                const Icon = config.icon;
                const count = currentUserData.activities[activity];
                const totalPoints = count * config.points;
                
                return (
                  <div key={activity} className="bg-white rounded-lg p-4 shadow-md yegate-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mr-3">
                          <Icon className="text-teal-600" size={20} />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800 text-sm">{config.label}</div>
                          <div className="text-teal-600 font-bold">{config.points} pts c/u</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-800">{count}</div>
                        <div className="text-sm text-gray-600">{totalPoints} pts</div>
                      </div>
                    </div>
                    
                    {viewMode === 'admin' && selectedUser && (
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => updateUserActivity(selectedUser, activity, -1)}
                          className="w-8 h-8 bg-red-100 hover:bg-red-200 rounded-full flex items-center justify-center text-red-600 font-bold transition-colors"
                        >
                          -
                        </button>
                        <div className="flex-1 mx-3 bg-gray-100 rounded-full h-2">
                          <div 
                            className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: count > 0 ? `${Math.min((count / 10) * 100, 100)}%` : '0%' }}
                          ></div>
                        </div>
                        <button
                          onClick={() => updateUserActivity(selectedUser, activity, 1)}
                          className="w-8 h-8 bg-teal-100 hover:bg-teal-200 rounded-full flex items-center justify-center text-teal-600 font-bold transition-colors"
                        >
                          +
                        </button>
                      </div>
                    )}

                    {viewMode === 'user' && (
                      <div className="flex-1 bg-gray-100 rounded-full h-2">
                        <div 
                          className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: count > 0 ? `${Math.min((count / 10) * 100, 100)}%` : '0%' }}
                        ></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Level Progress */}
            <div className="bg-white rounded-xl p-6 shadow-md mb-6 yegate-shadow">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Niveles Yégate</h3>
              <div className="space-y-3">
                {levels.map((level, index) => {
                  const isActive = userPoints >= level.min && userPoints <= level.max;
                  const isCompleted = userPoints > level.max;
                  
                  return (
                    <div key={index} className={`flex items-center p-3 rounded-lg ${
                      isActive ? 'bg-teal-50 border border-teal-200' : 
                      isCompleted ? 'bg-green-50 border border-green-200' : 
                      'bg-gray-50'
                    }`}>
                      <div className={`w-4 h-4 rounded-full mr-3 ${
                        isActive ? level.color : 
                        isCompleted ? 'bg-green-500' : 
                        'bg-gray-300'
                      }`}></div>
                      <div className="flex-1">
                        <div className={`font-semibold ${isActive ? 'text-teal-800' : 'text-gray-700'}`}>
                          {level.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {level.min} - {level.max === Infinity ? '∞' : level.max} puntos
                        </div>
                      </div>
                      {isActive && (
                        <div className="text-teal-600 font-bold">ACTUAL</div>
                      )}
                      {isCompleted && (
                        <div className="text-green-600 font-bold">✓</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-center space-x-4">
              {viewMode === 'user' && (
                <button
                  onClick={shareProgress}
                  className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-semibold transition-colors flex items-center space-x-2"
                >
                  <Share2 size={20} />
                  <span>Compartir Progreso</span>
                </button>
              )}
              
              {viewMode === 'admin' && (
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">
                    {selectedUser ? 'Editando puntos en tiempo real' : 'Selecciona un usuario para editar'}
                  </p>
                  <button
                    onClick={() => setIsAuthenticated(false)}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
                  >
                    Cerrar Sesión Admin
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Exportar el componente principal
export default YegatePointsCalculator;