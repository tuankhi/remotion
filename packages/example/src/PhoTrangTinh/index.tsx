import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import React from 'react';
import {
	AbsoluteFill,
	Audio,
	Easing,
	Sequence,
	staticFile,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

// Each slide is long enough for its voiceover (vo1-vo6) plus a pause
const DURATIONS = [120, 142, 192, 247, 135, 105];
const TRANSITION = 15;
const VOICE_DELAY = 12;
export const phoTrangTinhDuration =
	DURATIONS.reduce((a, b) => a + b, 0) - TRANSITION * (DURATIONS.length - 1);
const starts = DURATIONS.map(
	(_, i) => DURATIONS.slice(0, i).reduce((a, b) => a + b, 0) - TRANSITION * i,
);

const CREAM = '#F6EEDC';
const IVORY = '#EFE3C6';
const BROWN = '#3B2414';
const RED = '#C8372D';
const GREEN = '#4F7A3A';
const FONT = "'Be Vietnam Pro', 'DejaVu Sans', 'Noto Sans', sans-serif";

const useEnter = (delay: number) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: frame - delay, fps, config: {damping: 200}});
};

const Rise: React.FC<{
	readonly delay: number;
	readonly children: React.ReactNode;
	readonly style: React.CSSProperties | null;
}> = ({delay, children, style}) => {
	const p = useEnter(delay);
	return (
		<div
			style={{
				opacity: p,
				transform: `translateY(${interpolate(p, [0, 1], [40, 0])}px)`,
				...style,
			}}
		>
			{children}
		</div>
	);
};

const Headline: React.FC<{
	readonly children: React.ReactNode;
	readonly delay: number;
}> = ({children, delay}) => (
	<Rise
		delay={delay}
		style={{
			fontFamily: FONT,
			fontSize: 78,
			fontWeight: 800,
			lineHeight: 1.18,
			color: BROWN,
			textAlign: 'center',
			padding: '0 80px',
		}}
	>
		{children}
	</Rise>
);

const Mark: React.FC<{
	readonly children: React.ReactNode;
	readonly color: string;
}> = ({children, color}) => <span style={{color}}>{children}</span>;

const Tag: React.FC<{readonly children: React.ReactNode}> = ({children}) => (
	<Rise delay={0} style={{display: 'flex', justifyContent: 'center'}}>
		<div
			style={{
				fontFamily: FONT,
				fontSize: 34,
				fontWeight: 700,
				letterSpacing: 4,
				color: CREAM,
				background: BROWN,
				padding: '14px 34px',
				borderRadius: 999,
			}}
		>
			{children}
		</div>
	</Rise>
);

// Wavy noodle strands drawn on with a stroke-dash animation
const Noodles: React.FC<{
	readonly color: string;
	readonly glow: boolean;
	readonly delay: number;
	readonly width: number;
}> = ({color, glow, delay, width}) => {
	const frame = useCurrentFrame();
	const draw = interpolate(frame - delay, [0, 40], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.out(Easing.cubic),
	});
	const strands = new Array(9).fill(true).map((_, i) => {
		const y = 40 + i * 26;
		const phase = i * 0.9 + frame / 25;
		let d = `M 0 ${y}`;
		for (let x = 0; x <= 600; x += 20) {
			d += ` L ${x} ${y + Math.sin(x / 55 + phase) * 12}`;
		}
		return d;
	});
	return (
		<svg
			viewBox="0 0 600 300"
			style={{
				width,
				filter: glow
					? `drop-shadow(0 0 ${18 + Math.sin(frame / 6) * 6}px rgba(190,230,255,0.95))`
					: 'none',
			}}
		>
			{strands.map((d) => (
				<path
					key={d.slice(0, 12)}
					d={d}
					fill="none"
					stroke={color}
					strokeWidth={16}
					strokeLinecap="round"
					pathLength={1}
					strokeDasharray={1}
					strokeDashoffset={1 - draw}
				/>
			))}
		</svg>
	);
};

const Sparkle: React.FC<{
	readonly x: number;
	readonly y: number;
	readonly offset: number;
}> = ({x, y, offset}) => {
	const frame = useCurrentFrame();
	const s = (Math.sin((frame + offset) / 7) + 1) / 2;
	return (
		<svg
			viewBox="-10 -10 20 20"
			style={{
				position: 'absolute',
				left: x,
				top: y,
				width: 60,
				transform: `scale(${0.4 + s * 0.8}) rotate(${frame * 2}deg)`,
				opacity: 0.3 + s * 0.7,
			}}
		>
			<path
				d="M0 -10 L2 -2 L10 0 L2 2 L0 10 L-2 2 L-10 0 L-2 -2 Z"
				fill="#fff"
			/>
		</svg>
	);
};

const Card: React.FC<{
	readonly children: React.ReactNode;
	readonly background: string;
	readonly delay: number;
}> = ({children, background, delay}) => {
	const p = useEnter(delay);
	return (
		<div
			style={{
				transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`,
				opacity: p,
				background,
				borderRadius: 48,
				padding: 50,
				position: 'relative',
				display: 'flex',
				justifyContent: 'center',
				boxShadow: '0 30px 60px rgba(59,36,20,0.18)',
			}}
		>
			{children}
		</div>
	);
};

const Pill: React.FC<{
	readonly children: React.ReactNode;
	readonly color: string;
	readonly delay: number;
}> = ({children, color, delay}) => (
	<Rise
		delay={delay}
		style={{
			fontFamily: FONT,
			fontSize: 44,
			fontWeight: 700,
			color: '#fff',
			background: color,
			padding: '22px 40px',
			borderRadius: 28,
			textAlign: 'center',
		}}
	>
		{children}
	</Rise>
);

const Layout: React.FC<{readonly children: React.ReactNode}> = ({children}) => (
	<AbsoluteFill
		style={{
			background: `radial-gradient(circle at 50% 35%, #FFF8EA 0%, ${CREAM} 60%, #EAD9B8 100%)`,
			justifyContent: 'center',
			alignItems: 'center',
			gap: 60,
			paddingTop: 80,
		}}
	>
		{children}
	</AbsoluteFill>
);

const Slide1: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<Layout>
			<Tag>SỰ THẬT</Tag>
			<Headline delay={5}>
				Sợi phở càng{' '}
				<span style={{color: '#3FA7D6', whiteSpace: 'nowrap'}}>TRẮNG TINH</span>
				<br />
				có phải càng ngon?
			</Headline>
			<Card background="#20354A" delay={15}>
				<Noodles color="#FFFFFF" glow delay={20} width={760} />
				<Sparkle x={60} y={40} offset={0} />
				<Sparkle x={720} y={80} offset={20} />
				<Sparkle x={400} y={300} offset={40} />
			</Card>
			<Rise
				delay={30}
				style={{
					fontFamily: FONT,
					fontSize: 260,
					fontWeight: 900,
					color: RED,
					lineHeight: 1,
					transform: `rotate(${Math.sin(frame / 8) * 8}deg)`,
				}}
			>
				?
			</Rise>
		</Layout>
	);
};

const Slide2: React.FC = () => {
	const frame = useCurrentFrame();
	const grains = new Array(18).fill(true).map((_, i) => ({
		x: 80 + (i % 6) * 120 + (Math.floor(i / 6) % 2) * 50,
		y: 60 + Math.floor(i / 6) * 90,
		r: (i * 37) % 60,
	}));
	return (
		<Layout>
			<Tag>GẠO THẬT</Tag>
			<Headline delay={5}>
				Gạo tự nhiên sau xay xát luôn có màu{' '}
				<Mark color="#B08A3E">trắng ngà</Mark> mộc mạc
			</Headline>
			<Card background="#FFFDF7" delay={15}>
				<svg viewBox="0 0 800 300" style={{width: 800}}>
					{grains.map((g, i) => {
						const p = interpolate(frame - 20 - i * 2, [0, 15], [0, 1], {
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						});
						return (
							<ellipse
								key={`${g.x}-${g.y}`}
								cx={g.x}
								cy={g.y + (1 - p) * -80}
								rx={40}
								ry={18}
								opacity={p}
								fill={IVORY}
								stroke="#D9C79E"
								strokeWidth={3}
								transform={`rotate(${g.r - 30} ${g.x} ${g.y})`}
							/>
						);
					})}
				</svg>
			</Card>
			<Rise delay={45} style={{display: 'flex', gap: 30, alignItems: 'center'}}>
				<div
					style={{
						width: 110,
						height: 110,
						borderRadius: 24,
						background: IVORY,
						border: '4px solid #D9C79E',
					}}
				/>
				<div
					style={{
						fontFamily: FONT,
						fontSize: 46,
						fontWeight: 700,
						color: BROWN,
					}}
				>
					Màu tự nhiên = <Mark color={GREEN}>an tâm</Mark>
				</div>
			</Rise>
		</Layout>
	);
};

const Slide3: React.FC = () => {
	const frame = useCurrentFrame();
	const pulse = 1 + Math.sin(frame / 5) * 0.06;
	return (
		<Layout>
			<Tag>CẢNH BÁO</Tag>
			<Headline delay={5}>
				Trắng <Mark color="#3FA7D6">phát sáng</Mark>, bóng loáng?
			</Headline>
			<Card background="#20354A" delay={12}>
				<Noodles color="#FFFFFF" glow delay={15} width={700} />
				<svg
					viewBox="0 0 100 90"
					style={{
						position: 'absolute',
						width: 200,
						right: -40,
						top: -60,
						transform: `scale(${pulse})`,
					}}
				>
					<path
						d="M50 4 L96 86 L4 86 Z"
						fill="#F2B705"
						stroke={BROWN}
						strokeWidth={5}
						strokeLinejoin="round"
					/>
					<rect x={45} y={30} width={10} height={32} rx={4} fill={BROWN} />
					<circle cx={50} cy={73} r={6} fill={BROWN} />
				</svg>
			</Card>
			<div
				style={{fontFamily: FONT, fontSize: 48, fontWeight: 600, color: BROWN}}
			>
				<Rise delay={30} style={null}>
					Dễ chứa:
				</Rise>
			</div>
			<div
				style={{display: 'flex', flexDirection: 'column', gap: 24, width: 820}}
			>
				<Pill color={RED} delay={40}>
					Chất tẩy trắng quang học
				</Pill>
				<Pill color={RED} delay={52}>
					Phụ gia làm dai
				</Pill>
			</div>
		</Layout>
	);
};

const Bowl: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<svg viewBox="0 0 600 420" style={{width: 720}}>
			{[0, 1, 2].map((i) => {
				const t = ((frame + i * 20) % 60) / 60;
				return (
					<path
						key={i}
						d={`M ${220 + i * 80} 160 q -25 -40 0 -80 q 25 -40 0 -80`}
						fill="none"
						stroke="#BFAF95"
						strokeWidth={10}
						strokeLinecap="round"
						opacity={Math.sin(t * Math.PI) * 0.8}
						transform={`translate(0 ${-t * 40})`}
					/>
				);
			})}
			<ellipse
				cx={300}
				cy={200}
				rx={260}
				ry={50}
				fill="#E8F4F8"
				stroke="#9CC9D9"
				strokeWidth={6}
			/>
			{[0, 1, 2, 3].map((i) => (
				<path
					key={i}
					d={`M ${120 + i * 20} ${190 + i * 6} q 90 ${-20 + i * 8} 180 0 t 180 0`}
					fill="none"
					stroke={IVORY}
					strokeWidth={12}
					strokeLinecap="round"
				/>
			))}
			<path d="M 40 200 Q 60 400 300 400 Q 540 400 560 200 Z" fill={RED} />
			<path
				d="M 40 200 Q 60 400 300 400 Q 540 400 560 200"
				fill="none"
				stroke="#8E2018"
				strokeWidth={6}
			/>
			<rect x={220} y={395} width={160} height={20} rx={8} fill="#8E2018" />
		</svg>
	);
};

const Check: React.FC<{
	readonly ok: boolean;
	readonly children: React.ReactNode;
	readonly delay: number;
}> = ({ok, children, delay}) => (
	<Rise
		delay={delay}
		style={{
			display: 'flex',
			alignItems: 'center',
			gap: 28,
			fontFamily: FONT,
			fontSize: 46,
			fontWeight: 600,
			color: BROWN,
		}}
	>
		<div
			style={{
				width: 72,
				height: 72,
				flexShrink: 0,
				borderRadius: 999,
				background: ok ? GREEN : RED,
				color: '#fff',
				fontSize: 44,
				fontWeight: 900,
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			{ok ? '✓' : '✕'}
		</div>
		<div>{children}</div>
	</Rise>
);

const Slide4: React.FC = () => (
	<Layout>
		<Tag>MẸO THỬ NHANH</Tag>
		<Headline delay={5}>
			Trụng sợi phở qua <Mark color={RED}>nước sôi</Mark>
		</Headline>
		<Rise delay={12} style={null}>
			<Bowl />
		</Rise>
		<div
			style={{display: 'flex', flexDirection: 'column', gap: 30, width: 860}}
		>
			<Check ok delay={30}>
				Nước trong
			</Check>
			<Check ok delay={42}>
				Thơm nhẹ mùi gạo
			</Check>
			<Check ok={false} delay={54}>
				Nước đục, mùi lạ? Cẩn trọng!
			</Check>
		</div>
	</Layout>
);

const Slide5: React.FC = () => {
	const frame = useCurrentFrame();
	const beat = 1 + Math.max(0, Math.sin(frame / 4)) * 0.08;
	return (
		<Layout>
			<svg
				viewBox="0 0 100 90"
				style={{width: 280, transform: `scale(${beat})`}}
			>
				<path
					d="M50 85 C20 62 2 45 2 26 C2 12 13 2 26 2 C36 2 45 8 50 17 C55 8 64 2 74 2 C87 2 98 12 98 26 C98 45 80 62 50 85 Z"
					fill={RED}
				/>
				<path d="M30 52 L50 34 L70 52 L70 70 L30 70 Z" fill="#fff" />
				<rect x={45} y={57} width={10} height={13} fill={RED} />
			</svg>
			<Headline delay={8}>
				Đừng đánh đổi <Mark color={RED}>sức khỏe gia đình</Mark> vì màu sắc bắt
				mắt!
			</Headline>
			<Rise delay={30} style={{display: 'flex', gap: 40}}>
				{[
					{label: 'Trắng ngà', color: IVORY, ok: true},
					{label: 'Trắng tinh', color: '#FFFFFF', ok: false},
				].map((s) => (
					<div
						key={s.label}
						style={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							gap: 18,
							fontFamily: FONT,
							fontSize: 42,
							fontWeight: 700,
							color: s.ok ? GREEN : RED,
						}}
					>
						<div
							style={{
								width: 300,
								height: 160,
								borderRadius: 32,
								background: s.color,
								border: `8px solid ${s.ok ? GREEN : RED}`,
								boxShadow: s.ok ? 'none' : '0 0 40px rgba(190,230,255,1)',
							}}
						/>
						{s.label} {s.ok ? '✓' : '✕'}
					</div>
				))}
			</Rise>
		</Layout>
	);
};

const Cta: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const pop = spring({frame: frame - 10, fps, config: {damping: 9}});
	return (
		<AbsoluteFill
			style={{
				background: RED,
				justifyContent: 'center',
				alignItems: 'center',
				gap: 50,
			}}
		>
			<div
				style={{
					width: 300,
					height: 300,
					borderRadius: 999,
					background: CREAM,
					color: RED,
					fontFamily: FONT,
					fontSize: 220,
					fontWeight: 900,
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					transform: `scale(${pop}) rotate(${interpolate(pop, [0, 1], [-90, 0])}deg)`,
				}}
			>
				@
			</div>
			<Rise
				delay={18}
				style={{
					fontFamily: FONT,
					fontSize: 96,
					fontWeight: 900,
					color: CREAM,
					textAlign: 'center',
					lineHeight: 1.15,
					padding: '0 80px',
				}}
			>
				Tag ngay
				<br />
				người thân
				<br />
				hay ăn phở!
			</Rise>
			<Rise
				delay={30}
				style={{
					fontFamily: FONT,
					fontSize: 44,
					fontWeight: 600,
					color: '#FFD9C9',
				}}
			>
				Chia sẻ để cả nhà cùng ăn an toàn
			</Rise>
		</AbsoluteFill>
	);
};

const Progress: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill
			style={{
				padding: '50px 50px 0',
				flexDirection: 'row',
				gap: 12,
				height: 'auto',
			}}
		>
			{[0, 1, 2, 3, 4].map((i) => (
				<div
					key={i}
					style={{
						flex: 1,
						height: 10,
						borderRadius: 10,
						background: 'rgba(59,36,20,0.18)',
						overflow: 'hidden',
					}}
				>
					<div
						style={{
							height: '100%',
							background: BROWN,
							width: `${interpolate(
								frame,
								[starts[i] + TRANSITION, starts[i + 1] + TRANSITION],
								[0, 100],
								{
									extrapolateLeft: 'clamp',
									extrapolateRight: 'clamp',
								},
							)}%`,
						}}
					/>
				</div>
			))}
		</AbsoluteFill>
	);
};

export const PhoTrangTinh: React.FC = () => {
	const slides = [Slide1, Slide2, Slide3, Slide4, Slide5];
	return (
		<AbsoluteFill>
			<TransitionSeries>
				{slides.map((S, i) => (
					<React.Fragment key={S.name}>
						<TransitionSeries.Sequence durationInFrames={DURATIONS[i]}>
							<S />
						</TransitionSeries.Sequence>
						<TransitionSeries.Transition
							presentation={i === 4 ? fade() : slide({direction: 'from-right'})}
							timing={linearTiming({durationInFrames: TRANSITION})}
						/>
					</React.Fragment>
				))}
				<TransitionSeries.Sequence durationInFrames={DURATIONS[5]}>
					<Cta />
				</TransitionSeries.Sequence>
			</TransitionSeries>
			<Progress />
			<Audio
				src={staticFile('pho-trang-tinh/music.mp3')}
				volume={(f) =>
					interpolate(
						f,
						[0, 15, phoTrangTinhDuration - 30, phoTrangTinhDuration],
						[0, 0.14, 0.14, 0],
						{extrapolateRight: 'clamp'},
					)
				}
			/>
			{starts.map((start, i) => (
				<Sequence
					key={start}
					from={start + (i === 0 ? 0 : TRANSITION) + VOICE_DELAY}
					layout="none"
				>
					<Audio src={staticFile(`pho-trang-tinh/vo${i + 1}.mp3`)} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
