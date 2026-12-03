charPos=(function(orig){return function(where,st){var r=orig(where,st);if(where==='in'){var hp=r.px!=null;r.ox=hp?61:70;r.px=hp?79:null}return r}})(charPos);
