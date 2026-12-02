import {Composition, registerRoot} from 'remotion';
import {PhoTrangTinh, phoTrangTinhDuration} from '.';

registerRoot(() => (
	<Composition
		id="pho-trang-tinh"
		component={PhoTrangTinh}
		durationInFrames={phoTrangTinhDuration}
		fps={30}
		width={1080}
		height={1920}
	/>
));
