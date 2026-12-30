interface AvatarProps {
  nickname: string,
  realname: string
}

function Avatar(props: AvatarProps) {
  return (
    <div className="
      flex 
      flex-row
      items-center
      w-full
      group
      ">

      <div className="relative mr-20 shrink-0">
        <div
          aria-hidden="true"
          className="
            absolute
            -inset-2
            rounded-full
            bg-halo-ring
            opacity-60
            blur-2xl
            transition-opacity
            duration-300
            motion-safe:animate-halo-glow
            group-hover:opacity-90
            "
        />
        <div className="
          relative
          overflow-hidden
          rounded-full
          p-[6px]
          transition-transform
          duration-300
          motion-safe:group-hover:scale-105
          ">
          <div
            aria-hidden="true"
            className="
              absolute
              inset-0
              bg-halo-ring
              motion-safe:animate-halo-spin
              "
          />
          <img
            className="
              relative
              block
              rounded-full
              "
            src="./src/assets/photo.png"
            alt={`Foto de perfil de ${props.realname}`}
          />
        </div>
      </div>

      <div className="text-center justify-between">

        <div>
          <h1>{props.nickname}</h1>
        </div>

        <div className="mt-3">
          <h2>{props.realname}</h2>
        </div>

        <div>
          <button className="w-80 mt-5">
            Follow
          </button>
        </div>

      </div>

    </div>
  );
}

export default Avatar;
