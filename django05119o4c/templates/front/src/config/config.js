export default {
	baseUrl: 'http://localhost:8080/django05119o4c/',
	name: '/django05119o4c',
	indexNav: [
		{
			name: '电影信息',
			url: '/index/dianyingxinxi',
		},
		{
			name: '动作电影',
			url: '/index/actionmovieinfo',
		},
		{
			name: '动漫信息',
			url: '/index/cartooninfo',
		},
		{
			name: '电影资讯',
			url: '/index/news'
		},
	],
	cateList: [
		{
			name: '电影资讯',
			refTable: 'newstype',
			refColumn: 'typename',
		},
	]
}
