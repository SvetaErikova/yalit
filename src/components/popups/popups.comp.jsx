import { Form } from '../form/form-comp.jsx';
import { Is_cascade_mini } from '../_ui/is_cascade/is_cascade_mini.jsx';
import { Button } from '../_ui/button/button.jsx';
import { Nav } from '../nav/nav.jsx';
import { HeaderInfo } from '../header/header-info.jsx';
import { Card_hotel_select } from '../_ui/card/content/hotel_select.jsx';

const PopupsLayout = ({
  data,
  className,
  children,
  btnClose = true,
  popupTitle,
  popupIcon,
  popupActions,
}) => {
  const hasHead = Boolean(popupTitle || popupIcon || btnClose);

  return (
    <div className={`popup ${className || ''}`} data-popup={data}>
      <div className="popup--content">
        {hasHead && (
          <div className="popup--head">
            {(popupIcon || popupTitle) && (
              <div className="popup--title">
                {popupIcon && <span className={popupIcon}></span>}
                {popupTitle}
              </div>
            )}
            {btnClose && (
              <div className="popup--close" data-closepopup="">
                <span className="icon-ic-close"></span>
              </div>
            )}
          </div>
        )}
        <div className="popup--content_wrapper">
          {children}
        </div>
        {popupActions && <div className="popup--action">{popupActions}</div>}
      </div>
    </div>
  );
};
export const PopupHotelSelect =() =>{
  return (
    <div className={'popup popup-hotel_select'} data-popup={'popup_for_hotels_select'}>
      <div className={'popup--content '}>
        <div className="block--elements">
          <Card_hotel_select img={'/assets/img/1.jpg'} rating={'5'} title={'Отель кол гали'} subtitle={'Болгар'}></Card_hotel_select>
          <Card_hotel_select img={'/assets/img/1.jpg'} rating={'4'} title={'Отель ногай'} subtitle={'казань'}></Card_hotel_select>
          <Card_hotel_select img={'/assets/img/1.jpg'} rating={'5'} title={'ак барс резорт'} subtitle={'казань'}></Card_hotel_select>
          <a href={'/'} className={'card'}>
            <div className="card--image">
              <img src={'/assets/img/1.jpg'}  />
            </div>
            <div className="card--content">
              <div className="card--stars">
                <div className="star-rate" data-stars={'5'}></div>
                /
                <div className="star-rate" data-stars={'4'}></div>
                {/*<svg className="star-rate" viewBox="0 0 160 32" itemProp="ratingValue" content={'5'}>*/}
                {/*  <g mask="url(#stars-mask)">*/}
                {/*    <rect width="100%" height="100%" fill="var(--inactive_stars)"></rect>*/}
                {/*  </g>*/}
                {/*  <g mask="url(#stars-mask)">*/}
                {/*    <rect width={`${(5 / 5) * 100}%`} height="100%" fill="var(--star-color)"></rect>*/}
                {/*  </g>*/}
                {/*</svg>*/}
                {/*<span>/</span>*/}
                {/*<svg className="star-rate" viewBox="0 0 160 32" itemProp="ratingValue" content={'4'}>*/}
                {/*  <g mask="url(#stars-mask)">*/}
                {/*    <rect width="100%" height="100%" fill="var(--inactive_stars)"></rect>*/}
                {/*  </g>*/}
                {/*  <g mask="url(#stars-mask)">*/}
                {/*    <rect width={`${(4 / 5) * 100}%`} height="100%" fill="var(--star-color)"></rect>*/}
                {/*  </g>*/}
                {/*</svg>*/}
              </div>

              <div className="card--title">Миллениум Панорама</div>
              <div className="card--subtitle">казань</div>

            </div>
          </a>
          <Card_hotel_select img={'/assets/img/1.jpg'} rating={'5'} title={'Миллениум Панорама'} subtitle={'казань'}></Card_hotel_select>
          <Card_hotel_select img={'/assets/img/1.jpg'} rating={'5'} title={'рисала'} subtitle={'казань'}></Card_hotel_select>
        </div>
        <div class="popup--close">
          <button class="button button-filled-primary" data-closepopup={'popup_for_hotels_select'}>
            <span>закрыть</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export const PopupCascade = () => {
  return (
    <PopupsLayout data={'popup_for_cascade'}
                  popupTitle={'Попап каскад'}>

      <Is_cascade_mini></Is_cascade_mini>
    </PopupsLayout>
  );
};

export const PopupForm = () => {
  return (
    <PopupsLayout data={'popup_for_form'}>
      <Form></Form>
    </PopupsLayout>
  );
};

export const PopupRoomAdvantages = () => {
  return (
    <PopupsLayout data={'popup_for_room_advantages'} popupTitle="popupTitle">
      <div class="popup__content is_cascade">


      </div>
    </PopupsLayout>
  );
};
export const PopupFilter = () => {
  return (
    <PopupsLayout data={'popup_for_filters'} className={'popup-filters'}>
      <div class="popup--filters">

      </div>
    </PopupsLayout>
  );
};
export const PopupCookies = () => {
  return (
    <PopupsLayout
      data="popup_for_cookies"
      btnClose={false}
      popupTitle="Pop-up notification"
      popupIcon={'icon-ic-phone'}
      popupActions={
   < >
     <Button type="filled-primary" data-closepopup="" data-accept="" >
       принять все
     </Button>
     <Button  type="filled-secondary" data-closepopup="" >
       отказаться
     </Button>
   </>
      }
    >
      <p>
        Этот веб-сайт использует файлы cookie, чтобы помочь вам лучше и удобнее просматривать веб-сайт
      </p>
    </PopupsLayout>
  );
};

export const PopupConfirmation = () =>{
  return(
    <PopupsLayout data={'popup_for_confirmation'} popupTitle={'ЗАЯВКА ОТПРАВЛЕНА'}>
      <p>Спасибо! Мы получили вашу заявку и свяжемся с вами в ближайшее время для подтверждения.</p>
    </PopupsLayout>
  )
}


export const Popups = () => {
  return (
    <>
      <PopupHotelSelect></PopupHotelSelect>
      <PopupRoomAdvantages></PopupRoomAdvantages>
      <PopupForm></PopupForm>
      <PopupCascade></PopupCascade>
      <PopupConfirmation></PopupConfirmation>
      <PopupFilter></PopupFilter>
      <PopupCookies></PopupCookies>
    </>
  );
};
