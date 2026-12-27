import logo from '../../../../../../../assets/tmdb/logo.svg'

export default function TmdbLogo() {
    return (
        <img className="w-58 sm:w-67 md:w-76 lg:w-48 xl:w-57 2xl:w-66 object-cover" src={logo} alt="TMDB logo" />
    )
}