(function (global) {
  'use strict';

  var MASCOT_CONFIGS = {
    RI: {
      name: 'น้องโรโบ-เทค',
      palette: ['#FFEDD5', '#DBEAFE'],
      outfit: '#EA580C',
      accent: '#2563EB',
      hairStyle: 'spiky',
      hairColor: '#1E293B',
      expression: 'focused',
      headgear: 'goggles',
      leftProp: 'robot',
      rightProp: 'wrench'
    },
    RA: {
      name: 'น้องคราฟต์-อาร์ต',
      palette: ['#FCE7F3', '#FFEDD5'],
      outfit: '#DB2777',
      accent: '#F59E0B',
      hairStyle: 'wavy',
      hairColor: '#3B2F2F',
      expression: 'sparkle',
      headgear: 'beret',
      leftProp: 'palette',
      rightProp: 'cube3d'
    },
    RS: {
      name: 'น้องแอคทีฟ-แคร์',
      palette: ['#CCFBF1', '#FFEDD5'],
      outfit: '#0D9488',
      accent: '#F97316',
      hairStyle: 'ponytail',
      hairColor: '#27272A',
      expression: 'cheerful',
      headgear: 'headband',
      leftProp: 'heart',
      rightProp: 'trophy'
    },
    RE: {
      name: 'น้องเวนเจอร์-ลุย',
      palette: ['#FEF3C7', '#FFEDD5'],
      outfit: '#D97706',
      accent: '#0F172A',
      hairStyle: 'parted',
      hairColor: '#1F2937',
      expression: 'confident',
      headgear: 'cap',
      leftProp: 'rocket',
      rightProp: 'briefcase'
    },
    RC: {
      name: 'น้องพรีซิชัน-เป๊ะ',
      palette: ['#DBEAFE', '#E2E8F0'],
      outfit: '#2563EB',
      accent: '#EA580C',
      hairStyle: 'neat',
      hairColor: '#1E293B',
      expression: 'focused',
      headgear: 'glasses',
      leftProp: 'blueprint',
      rightProp: 'gear'
    },
    IA: {
      name: 'น้องไอเดีย-ดีไซน์',
      palette: ['#E0E7FF', '#FCE7F3'],
      outfit: '#4F46E5',
      accent: '#EC4899',
      hairStyle: 'bob',
      hairColor: '#312E81',
      expression: 'curious',
      headgear: 'roundGlasses',
      leftProp: 'magnifier',
      rightProp: 'stylus'
    },
    IS: {
      name: 'น้องมายด์-ฮีลเลอร์',
      palette: ['#E0E7FF', '#CCFBF1'],
      outfit: '#0D9488',
      accent: '#4F46E5',
      hairStyle: 'wavy',
      hairColor: '#292524',
      expression: 'gentle',
      headgear: 'roundGlasses',
      leftProp: 'stethoscope',
      rightProp: 'book'
    },
    IE: {
      name: 'น้องกลยุทธ์-โปร',
      palette: ['#E0E7FF', '#FEF3C7'],
      outfit: '#4338CA',
      accent: '#F59E0B',
      hairStyle: 'parted',
      hairColor: '#1E293B',
      expression: 'confident',
      headgear: 'glasses',
      leftProp: 'bulb',
      rightProp: 'chart'
    },
    IC: {
      name: 'น้องดาต้า-ลอจิก',
      palette: ['#DBEAFE', '#E0E7FF'],
      outfit: '#1D4ED8',
      accent: '#06B6D4',
      hairStyle: 'neat',
      hairColor: '#0F172A',
      expression: 'focused',
      headgear: 'glasses',
      leftProp: 'laptop',
      rightProp: 'shield'
    },
    AS: {
      name: 'น้องสตอรี่-ใจฟู',
      palette: ['#FCE7F3', '#CCFBF1'],
      outfit: '#EC4899',
      accent: '#14B8A6',
      hairStyle: 'bun',
      hairColor: '#3F2E26',
      expression: 'gentle',
      headgear: 'headphones',
      leftProp: 'camera',
      rightProp: 'heart'
    },
    AE: {
      name: 'น้องแบรนด์-สตาร์',
      palette: ['#FCE7F3', '#FEF3C7'],
      outfit: '#DB2777',
      accent: '#F59E0B',
      hairStyle: 'spiky',
      hairColor: '#31102F',
      expression: 'sparkle',
      headgear: 'sunglasses',
      leftProp: 'megaphone',
      rightProp: 'palette'
    },
    AC: {
      name: 'น้องเลย์เอาต์-เนี้ยบ',
      palette: ['#FCE7F3', '#DBEAFE'],
      outfit: '#7C3AED',
      accent: '#3B82F6',
      hairStyle: 'bob',
      hairColor: '#1E1B4B',
      expression: 'focused',
      headgear: 'roundGlasses',
      leftProp: 'stylus',
      rightProp: 'checklist'
    },
    SE: {
      name: 'น้องลีดเดอร์-คอนเนกต์',
      palette: ['#CCFBF1', '#FEF3C7'],
      outfit: '#0F766E',
      accent: '#F59E0B',
      hairStyle: 'ponytail',
      hairColor: '#1E293B',
      expression: 'cheerful',
      headgear: 'none',
      leftProp: 'megaphone',
      rightProp: 'trophy'
    },
    SC: {
      name: 'น้องแคร์-ซัพพอร์ต',
      palette: ['#CCFBF1', '#DBEAFE'],
      outfit: '#0D9488',
      accent: '#2563EB',
      hairStyle: 'bun',
      hairColor: '#27272A',
      expression: 'gentle',
      headgear: 'none',
      leftProp: 'heart',
      rightProp: 'checklist'
    },
    EC: {
      name: 'น้องฟิน-เอ็กซ์เปิร์ต',
      palette: ['#FEF3C7', '#DBEAFE'],
      outfit: '#1E40AF',
      accent: '#D97706',
      hairStyle: 'parted',
      hairColor: '#0F172A',
      expression: 'confident',
      headgear: 'glasses',
      leftProp: 'chart',
      rightProp: 'calculator'
    }
  };

  function renderHairBack(style, color) {
    if (style === 'wavy') {
      return (
        '<path d="M70 105 C62 135, 68 158, 86 164 L154 164 C172 158, 178 135, 170 105 Z" fill="' + color + '"/>'
      );
    }
    if (style === 'bob') {
      return (
        '<path d="M68 104 C66 138, 76 150, 90 150 L150 150 C164 150, 174 138, 172 104 Z" fill="' + color + '"/>'
      );
    }
    if (style === 'ponytail') {
      return (
        '<path d="M158 84 C186 84, 194 120, 174 140 C166 126, 162 110, 158 98 Z" fill="' + color + '"/>' +
        '<circle cx="163" cy="87" r="6" fill="#F59E0B"/>'
      );
    }
    if (style === 'bun') {
      return (
        '<circle cx="120" cy="53" r="18" fill="' + color + '"/>' +
        '<path d="M107 62 Q120 56 133 62" stroke="#F472B6" stroke-width="4" stroke-linecap="round" fill="none"/>'
      );
    }
    return '';
  }

  function renderHairFront(style, color) {
    if (style === 'spiky') {
      return (
        '<path d="M72 106 C70 72, 92 54, 120 54 C148 54, 170 72, 168 106 C160 88, 148 80, 138 88 L128 72 L114 90 L102 74 C92 86, 80 90, 72 106 Z" fill="' + color + '"/>' +
        '<path d="M98 58 L108 44 L118 56 L132 43 L140 58" fill="' + color + '"/>'
      );
    }
    if (style === 'parted') {
      return (
        '<path d="M72 108 C70 70, 92 54, 122 54 C152 54, 170 72, 168 108 C160 88, 142 78, 124 84 C108 78, 86 88, 72 108 Z" fill="' + color + '"/>'
      );
    }
    if (style === 'neat') {
      return (
        '<path d="M73 105 C72 72, 94 56, 120 56 C146 56, 168 72, 167 105 C154 88, 134 86, 120 86 C106 86, 86 88, 73 105 Z" fill="' + color + '"/>'
      );
    }
    return (
      '<path d="M72 106 C72 70, 94 55, 120 55 C146 55, 168 70, 168 106 C158 88, 144 82, 130 88 C122 78, 110 82, 102 88 C90 82, 80 90, 72 106 Z" fill="' + color + '"/>'
    );
  }

  function renderFace(expression) {
    var eyes = '';
    var mouth = '';

    if (expression === 'sparkle') {
      eyes = (
        '<circle cx="101" cy="110" r="6.5" fill="#1E293B"/>' +
        '<circle cx="139" cy="110" r="6.5" fill="#1E293B"/>' +
        '<circle cx="99" cy="108" r="2.3" fill="#FFFFFF"/>' +
        '<circle cx="137" cy="108" r="2.3" fill="#FFFFFF"/>' +
        '<circle cx="103" cy="112" r="1.2" fill="#FDE047"/>' +
        '<circle cx="141" cy="112" r="1.2" fill="#FDE047"/>'
      );
      mouth = '<path d="M112 125 Q120 134 128 125 Z" fill="#FB7185" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>';
    } else if (expression === 'cheerful') {
      eyes = (
        '<path d="M94 111 Q101 103 108 111" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
        '<path d="M132 111 Q139 103 146 111" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round" fill="none"/>'
      );
      mouth = '<path d="M111 124 Q120 134 129 124 Z" fill="#FB7185" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>';
    } else if (expression === 'confident') {
      eyes = (
        '<circle cx="101" cy="111" r="6" fill="#1E293B"/>' +
        '<circle cx="139" cy="111" r="6" fill="#1E293B"/>' +
        '<circle cx="99" cy="109" r="2.1" fill="#FFFFFF"/>' +
        '<circle cx="137" cy="109" r="2.1" fill="#FFFFFF"/>' +
        '<path d="M93 99 L109 101" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M131 101 L147 99" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>'
      );
      mouth = '<path d="M112 126 Q121 131 129 123" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" fill="none"/>';
    } else if (expression === 'curious') {
      eyes = (
        '<circle cx="101" cy="110" r="6.5" fill="#1E293B"/>' +
        '<circle cx="139" cy="110" r="6.5" fill="#1E293B"/>' +
        '<circle cx="99" cy="108" r="2.4" fill="#FFFFFF"/>' +
        '<circle cx="137" cy="108" r="2.4" fill="#FFFFFF"/>' +
        '<path d="M94 98 Q101 94 108 98" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
        '<path d="M132 100 Q139 97 146 100" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" fill="none"/>'
      );
      mouth = '<path d="M114 126 Q120 131 126 126" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" fill="none"/>';
    } else {
      eyes = (
        '<circle cx="101" cy="110" r="6" fill="#1E293B"/>' +
        '<circle cx="139" cy="110" r="6" fill="#1E293B"/>' +
        '<circle cx="99" cy="108" r="2.2" fill="#FFFFFF"/>' +
        '<circle cx="137" cy="108" r="2.2" fill="#FFFFFF"/>'
      );
      mouth = '<path d="M113 125 Q120 131 127 125" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" fill="none"/>';
    }

    return (
      '<ellipse cx="89" cy="120" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.7"/>' +
      '<ellipse cx="151" cy="120" rx="6" ry="3.5" fill="#FDA4AF" opacity="0.7"/>' +
      eyes +
      mouth
    );
  }

  function renderHeadgear(type, accent) {
    if (type === 'goggles') {
      return (
        '<rect x="78" y="64" width="84" height="10" rx="5" fill="#475569"/>' +
        '<rect x="86" y="58" width="28" height="20" rx="7" fill="#38BDF8" stroke="#1E293B" stroke-width="2.5"/>' +
        '<rect x="126" y="58" width="28" height="20" rx="7" fill="#38BDF8" stroke="#1E293B" stroke-width="2.5"/>' +
        '<line x1="92" y1="64" x2="100" y2="64" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>' +
        '<line x1="132" y1="64" x2="140" y2="64" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>'
      );
    }
    if (type === 'beret') {
      return (
        '<path d="M74 74 C76 48, 128 40, 160 64 C166 70, 152 78, 120 74 C96 72, 78 78, 74 74 Z" fill="' + accent + '" stroke="#1E293B" stroke-width="2.5"/>' +
        '<line x1="120" y1="48" x2="124" y2="41" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>'
      );
    }
    if (type === 'cap') {
      return (
        '<path d="M76 74 C78 50, 162 50, 164 74 Z" fill="' + accent + '" stroke="#1E293B" stroke-width="2.5"/>' +
        '<path d="M115 72 L176 74 C178 78, 164 81, 134 78 Z" fill="#F59E0B" stroke="#1E293B" stroke-width="2.2"/>'
      );
    }
    if (type === 'headband') {
      return (
        '<path d="M75 80 Q120 68 165 80" stroke="' + accent + '" stroke-width="7" stroke-linecap="round" fill="none"/>'
      );
    }
    if (type === 'headphones') {
      return (
        '<path d="M68 106 C68 58, 172 58, 172 106" stroke="#334155" stroke-width="6" fill="none"/>' +
        '<rect x="61" y="96" width="12" height="24" rx="6" fill="' + accent + '" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="167" y="96" width="12" height="24" rx="6" fill="' + accent + '" stroke="#1E293B" stroke-width="2"/>'
      );
    }
    if (type === 'glasses') {
      return (
        '<rect x="87" y="101" width="27" height="19" rx="5" fill="rgba(255,255,255,0.22)" stroke="#1E293B" stroke-width="2.4"/>' +
        '<rect x="126" y="101" width="27" height="19" rx="5" fill="rgba(255,255,255,0.22)" stroke="#1E293B" stroke-width="2.4"/>' +
        '<line x1="114" y1="109" x2="126" y2="109" stroke="#1E293B" stroke-width="2.4"/>'
      );
    }
    if (type === 'roundGlasses') {
      return (
        '<circle cx="101" cy="110" r="12" fill="rgba(255,255,255,0.2)" stroke="#1E293B" stroke-width="2.4"/>' +
        '<circle cx="139" cy="110" r="12" fill="rgba(255,255,255,0.2)" stroke="#1E293B" stroke-width="2.4"/>' +
        '<line x1="113" y1="110" x2="127" y2="110" stroke="#1E293B" stroke-width="2.4"/>'
      );
    }
    if (type === 'sunglasses') {
      return (
        '<rect x="86" y="64" width="28" height="15" rx="6" fill="#0F172A" stroke="#FDE047" stroke-width="2"/>' +
        '<rect x="126" y="64" width="28" height="15" rx="6" fill="#0F172A" stroke="#FDE047" stroke-width="2"/>' +
        '<line x1="114" y1="70" x2="126" y2="70" stroke="#FDE047" stroke-width="2"/>'
      );
    }
    return '';
  }

  function renderProp(name, x, y) {
    var gStart = '<g transform="translate(' + x + ',' + y + ')">';
    var gEnd = '</g>';

    switch (name) {
      case 'robot':
        return gStart +
          '<rect x="-15" y="-14" width="30" height="24" rx="7" fill="#38BDF8" stroke="#1E293B" stroke-width="2.2"/>' +
          '<line x1="0" y1="-14" x2="0" y2="-22" stroke="#1E293B" stroke-width="2.2"/>' +
          '<circle cx="0" cy="-24" r="3.5" fill="#F59E0B" stroke="#1E293B" stroke-width="1.5"/>' +
          '<circle cx="-6" cy="-3" r="3" fill="#0F172A"/>' +
          '<circle cx="6" cy="-3" r="3" fill="#0F172A"/>' +
          '<line x1="-6" y1="5" x2="6" y2="5" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/>' +
          gEnd;
      case 'wrench':
        return gStart +
          '<g transform="rotate(-28)">' +
          '<rect x="-4" y="-12" width="8" height="28" rx="3" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>' +
          '<circle cx="0" cy="-14" r="9" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
          '<rect x="-3" y="-23" width="6" height="9" fill="#FFFFFF"/>' +
          '</g>' + gEnd;
      case 'palette':
        return gStart +
          '<ellipse cx="0" cy="0" rx="18" ry="14" fill="#FDE68A" stroke="#1E293B" stroke-width="2.2"/>' +
          '<circle cx="-7" cy="-4" r="3.2" fill="#EF4444"/>' +
          '<circle cx="2" cy="-6" r="3.2" fill="#3B82F6"/>' +
          '<circle cx="9" cy="-1" r="3.2" fill="#10B981"/>' +
          '<circle cx="-4" cy="5" r="3.2" fill="#A855F7"/>' +
          gEnd;
      case 'cube3d':
        return gStart +
          '<polygon points="0,-16 15,-8 15,8 0,16 -15,8 -15,-8" fill="#F97316" stroke="#1E293B" stroke-width="2"/>' +
          '<polyline points="-15,-8 0,0 15,-8" fill="none" stroke="#1E293B" stroke-width="2"/>' +
          '<line x1="0" y1="0" x2="0" y2="16" stroke="#1E293B" stroke-width="2"/>' +
          gEnd;
      case 'heart':
        return gStart +
          '<path d="M0 13 C-18 2, -18 -14, -7 -14 C-2 -14, 0 -9, 0 -9 C0 -9, 2 -14, 7 -14 C18 -14, 18 2, 0 13 Z" fill="#FB7185" stroke="#1E293B" stroke-width="2.2"/>' +
          gEnd;
      case 'trophy':
        return gStart +
          '<path d="M-11 -14 L11 -14 L9 2 C8 8, -8 8, -9 2 Z" fill="#FBBF24" stroke="#1E293B" stroke-width="2"/>' +
          '<rect x="-3" y="6" width="6" height="7" fill="#F59E0B" stroke="#1E293B" stroke-width="1.8"/>' +
          '<rect x="-9" y="13" width="18" height="5" rx="2" fill="#92400E" stroke="#1E293B" stroke-width="1.8"/>' +
          gEnd;
      case 'rocket':
        return gStart +
          '<path d="M0 -18 C10 -8, 10 6, 6 12 L-6 12 C-10 6, -10 -8, 0 -18 Z" fill="#F8FAFC" stroke="#1E293B" stroke-width="2.2"/>' +
          '<circle cx="0" cy="-3" r="4" fill="#38BDF8" stroke="#1E293B" stroke-width="1.8"/>' +
          '<path d="M-5 12 L0 21 L5 12 Z" fill="#F97316"/>' +
          gEnd;
      case 'briefcase':
        return gStart +
          '<rect x="-15" y="-10" width="30" height="22" rx="4" fill="#92400E" stroke="#1E293B" stroke-width="2.2"/>' +
          '<path d="M-6 -10 L-6 -15 L6 -15 L6 -10" fill="none" stroke="#1E293B" stroke-width="2.2"/>' +
          '<rect x="-3" y="-2" width="6" height="5" rx="1" fill="#FBBF24"/>' +
          gEnd;
      case 'blueprint':
        return gStart +
          '<rect x="-14" y="-15" width="28" height="30" rx="3" fill="#2563EB" stroke="#1E293B" stroke-width="2.2"/>' +
          '<rect x="-9" y="-9" width="18" height="18" fill="none" stroke="#BFDBFE" stroke-width="1.8" stroke-dasharray="3 2"/>' +
          '<line x1="-9" y1="0" x2="9" y2="0" stroke="#BFDBFE" stroke-width="1.5"/>' +
          gEnd;
      case 'gear':
        return gStart +
          '<circle cx="0" cy="0" r="13" fill="#94A3B8" stroke="#1E293B" stroke-width="2.2"/>' +
          '<circle cx="0" cy="0" r="5" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
          gEnd;
      case 'magnifier':
        return gStart +
          '<circle cx="-2" cy="-3" r="11" fill="#E0F2FE" stroke="#1E293B" stroke-width="2.5"/>' +
          '<line x1="6" y1="5" x2="15" y2="15" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>' +
          gEnd;
      case 'stylus':
        return gStart +
          '<g transform="rotate(30)">' +
          '<rect x="-4" y="-16" width="8" height="26" rx="3" fill="#EC4899" stroke="#1E293B" stroke-width="2"/>' +
          '<polygon points="-4,10 4,10 0,18" fill="#FDE68A" stroke="#1E293B" stroke-width="1.8"/>' +
          '</g>' + gEnd;
      case 'stethoscope':
        return gStart +
          '<path d="M-10 -12 C-10 4, 10 4, 10 -12" fill="none" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>' +
          '<line x1="0" y1="1" x2="0" y2="12" stroke="#0F172A" stroke-width="3"/>' +
          '<circle cx="0" cy="14" r="5" fill="#94A3B8" stroke="#0F172A" stroke-width="2"/>' +
          gEnd;
      case 'book':
        return gStart +
          '<rect x="-14" y="-13" width="28" height="26" rx="3" fill="#4F46E5" stroke="#1E293B" stroke-width="2.2"/>' +
          '<rect x="-9" y="-9" width="18" height="6" rx="1.5" fill="#FFFFFF"/>' +
          '<line x1="-9" y1="3" x2="9" y2="3" stroke="#C7D2FE" stroke-width="2" stroke-linecap="round"/>' +
          gEnd;
      case 'bulb':
        return gStart +
          '<circle cx="0" cy="-4" r="12" fill="#FDE047" stroke="#1E293B" stroke-width="2.2"/>' +
          '<rect x="-5" y="7" width="10" height="7" rx="2" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>' +
          gEnd;
      case 'chart':
        return gStart +
          '<rect x="-15" y="-14" width="30" height="26" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>' +
          '<rect x="-10" y="0" width="5" height="8" fill="#3B82F6"/>' +
          '<rect x="-2" y="-5" width="5" height="13" fill="#10B981"/>' +
          '<rect x="6" y="-9" width="5" height="17" fill="#F59E0B"/>' +
          gEnd;
      case 'laptop':
        return gStart +
          '<rect x="-15" y="-12" width="30" height="20" rx="3" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>' +
          '<rect x="-12" y="-9" width="24" height="14" rx="1.5" fill="#38BDF8"/>' +
          '<rect x="-18" y="8" width="36" height="5" rx="2" fill="#94A3B8" stroke="#1E293B" stroke-width="1.8"/>' +
          gEnd;
      case 'shield':
        return gStart +
          '<path d="M0 -15 L13 -10 L11 4 C9 12, 0 17, 0 17 C0 17, -9 12, -11 4 L-13 -10 Z" fill="#06B6D4" stroke="#1E293B" stroke-width="2.2"/>' +
          '<polyline points="-5,0 -1,4 6,-4" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
          gEnd;
      case 'camera':
        return gStart +
          '<rect x="-15" y="-10" width="30" height="21" rx="4" fill="#334155" stroke="#1E293B" stroke-width="2.2"/>' +
          '<circle cx="0" cy="1" r="6.5" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>' +
          '<rect x="-6" y="-14" width="12" height="4" rx="1.5" fill="#334155"/>' +
          gEnd;
      case 'megaphone':
        return gStart +
          '<polygon points="-13,-4 10,-14 10,12 -13,2" fill="#F59E0B" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<rect x="-10" y="3" width="5" height="10" rx="2" fill="#334155" stroke="#1E293B" stroke-width="1.8"/>' +
          gEnd;
      case 'checklist':
        return gStart +
          '<rect x="-13" y="-15" width="26" height="30" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>' +
          '<polyline points="-7,-5 -4,-2 1,-7" fill="none" stroke="#10B981" stroke-width="2.2" stroke-linecap="round"/>' +
          '<line x1="4" y1="-4" x2="9" y2="-4" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>' +
          '<polyline points="-7,5 -4,8 1,3" fill="none" stroke="#10B981" stroke-width="2.2" stroke-linecap="round"/>' +
          '<line x1="4" y1="6" x2="9" y2="6" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>' +
          gEnd;
      case 'calculator':
        return gStart +
          '<rect x="-12" y="-15" width="24" height="30" rx="4" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>' +
          '<rect x="-8" y="-11" width="16" height="7" rx="1.5" fill="#BAE6FD"/>' +
          '<circle cx="-5" cy="2" r="2" fill="#F8FAFC"/>' +
          '<circle cx="0" cy="2" r="2" fill="#F8FAFC"/>' +
          '<circle cx="5" cy="2" r="2" fill="#F8FAFC"/>' +
          '<circle cx="-5" cy="8" r="2" fill="#F8FAFC"/>' +
          '<circle cx="0" cy="8" r="2" fill="#F8FAFC"/>' +
          '<circle cx="5" cy="8" r="2" fill="#F59E0B"/>' +
          gEnd;
      default:
        return '';
    }
  }

  function renderMascotSvg(pairKey, customClass) {
    var cfg = MASCOT_CONFIGS[pairKey] || MASCOT_CONFIGS.IA;
    var gradId = 'mg_' + pairKey;
    var cls = customClass ? ' class="' + customClass + '"' : '';

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"' + cls + ' role="img" aria-label="ตัวการ์ตูน ' + cfg.name + '">' +
        '<defs>' +
          '<linearGradient id="' + gradId + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="' + cfg.palette[0] + '"/>' +
            '<stop offset="100%" stop-color="' + cfg.palette[1] + '"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<circle cx="120" cy="122" r="94" fill="url(#' + gradId + ')" stroke="#FFFFFF" stroke-width="4"/>' +
        '<circle cx="52" cy="54" r="5" fill="#FFFFFF" opacity="0.85"/>' +
        '<circle cx="188" cy="58" r="4" fill="#FFFFFF" opacity="0.85"/>' +
        '<path d="M192 84 L195 90 L201 93 L195 96 L192 102 L189 96 L183 93 L189 90 Z" fill="#FBBF24"/>' +
        '<ellipse cx="120" cy="212" rx="52" ry="8" fill="rgba(15, 23, 42, 0.12)"/>' +

        // Hair back
        renderHairBack(cfg.hairStyle, cfg.hairColor) +

        // Body & outfit
        '<path d="M84 198 C84 166, 96 154, 120 154 C144 154, 156 166, 156 198 C156 206, 84 206, 84 198 Z" fill="' + cfg.outfit + '" stroke="#1E293B" stroke-width="2.6"/>' +
        '<polygon points="108,154 120,174 132,154" fill="#FFFFFF"/>' +
        '<polygon points="116,158 124,158 122,178 118,178" fill="' + cfg.accent + '"/>' +

        // Hands
        '<circle cx="78" cy="176" r="9" fill="#FDE2C8" stroke="#1E293B" stroke-width="2.2"/>' +
        '<circle cx="162" cy="176" r="9" fill="#FDE2C8" stroke="#1E293B" stroke-width="2.2"/>' +

        // Neck & Ears
        '<rect x="112" y="140" width="16" height="17" rx="6" fill="#FBD3B6" stroke="#1E293B" stroke-width="2.2"/>' +
        '<circle cx="72" cy="112" r="9" fill="#FDE2C8" stroke="#1E293B" stroke-width="2.2"/>' +
        '<circle cx="168" cy="112" r="9" fill="#FDE2C8" stroke="#1E293B" stroke-width="2.2"/>' +

        // Head
        '<rect x="74" y="64" width="92" height="82" rx="40" fill="#FDE2C8" stroke="#1E293B" stroke-width="2.6"/>' +

        // Face & Hair Front & Headgear
        renderFace(cfg.expression) +
        renderHairFront(cfg.hairStyle, cfg.hairColor) +
        renderHeadgear(cfg.headgear, cfg.accent) +

        // Props
        renderProp(cfg.leftProp, 46, 162) +
        renderProp(cfg.rightProp, 194, 162) +
      '</svg>'
    );
  }

  global.CareerQuizMascots = {
    MASCOT_CONFIGS: MASCOT_CONFIGS,
    renderMascotSvg: renderMascotSvg
  };
})(typeof window !== 'undefined' ? window : globalThis);
